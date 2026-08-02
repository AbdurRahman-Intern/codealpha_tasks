import { useParams, useNavigate } from "react-router-dom";
import { Calendar, Clock, Users, Video, Link as LinkIcon } from "lucide-react";
import Header from "../../../components/layout/Header";
import Button from "../../../components/ui/Button";
import Badge from "../../../components/ui/Badge";
import Loader from "../../../components/ui/Loader";
import ParticipantsList from "../components/ParticipantsList";
import { useMeetingDetailsQuery, useMeetingParticipantsQuery, useJoinMeetingMutation } from "../../../hooks/useMeetings";
import { ROUTES, buildRoute } from "../../../constants/routes";

export default function MeetingDetails() {
  const { meetingId } = useParams();
  const navigate = useNavigate();
  const { data: meeting, isLoading } = useMeetingDetailsQuery(meetingId);
  const { data: participants } = useMeetingParticipantsQuery(meetingId);
  const joinMeetingMutation = useJoinMeetingMutation();

  console.log(participants);

  if (isLoading) return <Loader fullscreen label="Loading meeting..." />;

  const handleJoin = () => {
    console.log("Joining meeting with ID:", meetingId);
    joinMeetingMutation.mutate(
      { meetingId },
      { onSuccess: () => navigate(buildRoute(ROUTES.VIDEO_CALL, { meetingId })) }
      // { onSuccess: () => navigate(buildRoute(ROUTES.VIDEO_CALL)) }

    );
  };

  // console.log("Meeting details:", participants);

  return (
    <div>
      <Header
        title={meeting?.title || "Meeting"}
        subtitle={meeting?.description}
        actionLabel="Join meeting"
        actionIcon={<Video className="h-4 w-4" />}
        onAction={handleJoin}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="card space-y-4 p-5 lg:col-span-2">
          <div className="flex flex-wrap gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> {meeting?.scheduledAt}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {meeting?.duration} min
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4" /> {participants?.length || 0} participants
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-3">
            <LinkIcon className="h-4 w-4 text-slate-400" />
            <span className="flex-1 truncate text-sm text-slate-500">
              {window.location.origin}
              {buildRoute(ROUTES.VIDEO_CALL, { meetingId })}
            </span>
            <Button size="sm" variant="outline">
              Copy link
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="brand">{meeting?.status}</Badge>
            <Badge>{meeting?.visibility}</Badge>
          </div>
        </div>

        <div className="card p-0 lg:col-span-1">
          <div className="border-b border-slate-100 dark:border-slate-800 px-4 py-3 font-semibold text-slate-900 dark:text-white">
            Participants
          </div>
          <ParticipantsList participants={participants} />
        </div>
      </div>
    </div>
  );
}
