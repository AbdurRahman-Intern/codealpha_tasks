import { Video, Users, Clock, FolderOpen, Plus, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../../../components/layout/Header";
import Button from "../../../components/ui/Button";
import Badge from "../../../components/ui/Badge";
import EmptyState from "../../../components/ui/EmptyState";
import { Skeleton } from "../../../components/ui/Loader";
import { useMeetingsQuery, useMeetingHistoryQuery } from "../../../hooks/useMeetings";
import { useAuth } from "../../../hooks/useAuth";
import { ROUTES, buildRoute } from "../../../constants/routes";

const STAT_CARDS = [
  { label: "Meetings this week", key: "meetingsThisWeek", icon: Video },
  { label: "Total participants", key: "totalParticipants", icon: Users },
  { label: "Hours in calls", key: "hoursInCalls", icon: Clock },
  { label: "Files shared", key: "filesShared", icon: FolderOpen },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { data: upcoming, isLoading: upcomingLoading } = useMeetingsQuery({ status: "upcoming" });
  const { data: recent, isLoading: recentLoading } = useMeetingHistoryQuery({ limit: 5 });

  const stats = upcoming?.stats || {};

  return (
    <div>
      <Header
        title={`Welcome back${user?.fullName ? `, ${user.fullName.split(" ")[0]}` : ""}`}
        subtitle="Here's what's happening across your workspace."
        actionLabel="New Meeting"
        actionIcon={<Plus className="h-4 w-4" />}
        onAction={() => (window.location.href = ROUTES.CREATE_MEETING)}
      />

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STAT_CARDS.map(({ label, key, icon: Icon }) => (
          <div key={key} className="card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">{label}</span>
              <Icon className="h-4 w-4 text-brand-500" />
            </div>
            {upcomingLoading ? (
              <Skeleton className="mt-3 h-7 w-16" />
            ) : (
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{stats[key] ?? 0}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Upcoming meetings */}
        <div className="card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900 dark:text-white">Upcoming meetings</h3>
            <Link to={ROUTES.MEETINGS} className="flex items-center gap-1 text-sm text-brand-600 hover:underline">
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {upcomingLoading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : upcoming?.results?.length ? (
            <div className="space-y-3">
              {upcoming.results.map((meeting) => (
                <Link
                  key={meeting.id}
                  to={buildRoute(ROUTES.MEETING_DETAILS, { meetingId: meeting.id })}
                  className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 p-4 hover:border-brand-300 transition-colors"
                >
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{meeting.title}</p>
                    <p className="text-xs text-slate-500">{meeting.scheduledAt}</p>
                  </div>
                  <Badge variant="brand">{meeting.status}</Badge>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Video}
              title="No upcoming meetings"
              description="Schedule a meeting to see it appear here."
              actionLabel="Schedule meeting"
              onAction={() => (window.location.href = ROUTES.CREATE_MEETING)}
            />
          )}
        </div>

        {/* Quick actions */}
        <div className="card p-5">
          <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">Quick actions</h3>
          <div className="space-y-2">
            <Button variant="secondary" className="w-full justify-start" leftIcon={<Video className="h-4 w-4" />}>
              Start instant meeting
            </Button>
            <Button variant="secondary" className="w-full justify-start" leftIcon={<Users className="h-4 w-4" />}>
              Invite teammates
            </Button>
            <Button variant="secondary" className="w-full justify-start" leftIcon={<FolderOpen className="h-4 w-4" />}>
              Upload a file
            </Button>
          </div>
        </div>
      </div>

      {/* Recent meetings */}
      <div className="card mt-6 p-5">
        <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">Recent meetings</h3>
        {recentLoading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : recent?.results?.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500">
                  <th className="pb-2 font-medium">Title</th>
                  <th className="pb-2 font-medium">Date</th>
                  <th className="pb-2 font-medium">Duration</th>
                  <th className="pb-2 font-medium">Participants</th>
                </tr>
              </thead>
              <tbody>
                {recent.results.map((m) => (
                  <tr key={m.id} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="py-3 font-medium text-slate-800 dark:text-slate-100">{m.title}</td>
                    <td className="py-3 text-slate-500">{m.date}</td>
                    <td className="py-3 text-slate-500">{m.duration}</td>
                    <td className="py-3 text-slate-500">{m.participantCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState icon={Clock} title="No meeting history yet" description="Your past meetings will show up here." />
        )}
      </div>
    </div>
  );
}
