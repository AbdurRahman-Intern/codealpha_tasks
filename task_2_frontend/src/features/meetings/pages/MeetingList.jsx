import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Video, MoreVertical, Calendar } from "lucide-react";
import Header from "../../../components/layout/Header";
import SearchBox from "../../../components/ui/SearchBox";
import Badge from "../../../components/ui/Badge";
import EmptyState from "../../../components/ui/EmptyState";
import Pagination from "../../../components/ui/Pagination";
import Dropdown from "../../../components/ui/Dropdown";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import { Skeleton } from "../../../components/ui/Loader";
import { useMeetingsQuery, useDeleteMeetingMutation } from "../../../hooks/useMeetings";
import { useDebounce } from "../../../hooks/useDebounce";
import { ROUTES, buildRoute } from "../../../constants/routes";

const STATUS_VARIANTS = { live: "success", scheduled: "brand", ended: "default" };

export default function MeetingList() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState(null);
  const debouncedSearch = useDebounce(search);

  const { data, isLoading } = useMeetingsQuery({ search: debouncedSearch, page });
  const deleteMeetingMutation = useDeleteMeetingMutation();
  console.log(data)
  return (
    <div>
      <Header
        title="Meetings"
        subtitle="Manage upcoming, live, and past meetings."
        actionLabel="New Meeting"
        actionIcon={<Plus className="h-4 w-4" />}
        onAction={() => (window.location.href = ROUTES.CREATE_MEETING)}
      />

      <div className="mb-4">
        <SearchBox value={search} onChange={setSearch} placeholder="Search meetings..." />
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : data?.data?.length ? (
        <div className="space-y-3">
          {data?.data.map((meeting) => (
            <div key={meeting.id} className="card flex items-center justify-between p-4">
              <Link
                to={buildRoute(ROUTES.MEETING_DETAILS, { meetingId: meeting.id })}
                className="flex flex-1 items-center gap-4"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-900/30">
                  <Video className="h-5 w-5 text-brand-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{meeting.title}</p>
                  <p className="flex items-center gap-1 text-xs text-slate-500">
                    <Calendar className="h-3 w-3" /> {meeting.scheduledAt}
                  </p>
                </div>
              </Link>
              <div className="flex items-center gap-3">
                <Badge variant={STATUS_VARIANTS[meeting.status] || "default"}>{meeting.status}</Badge>
                <Dropdown
                  trigger={
                    <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  }
                  items={[
                    { label: "Join", onClick: () => (window.location.href = buildRoute(ROUTES.VIDEO_CALL, { meetingId: meeting.id })) },
                    // { label: "Join", onClick: () => (window.location.href = buildRoute(ROUTES.VIDEO_CALL)) },

                    { label: "Edit", onClick: () => { } },
                    { label: "Delete", danger: true, onClick: () => setPendingDelete(meeting.id) },
                  ]}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Video}
          title="No meetings found"
          description="Create your first meeting to get your team together."
          actionLabel="New meeting"
          onAction={() => (window.location.href = ROUTES.CREATE_MEETING)}
        />
      )}

      {data?.totalPages > 1 && (
        <div className="mt-6">
          <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          deleteMeetingMutation.mutate(pendingDelete);
          setPendingDelete(null);
        }}
        title="Delete meeting?"
        description="This will permanently remove the meeting and its history."
        confirmLabel="Delete"
        isLoading={deleteMeetingMutation.isPending}
      />
    </div>
  );
}
