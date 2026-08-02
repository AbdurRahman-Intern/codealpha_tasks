import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import Header from "../../../components/layout/Header";
import Input from "../../../components/ui/Input";
import Textarea from "../../../components/ui/Textarea";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { useCreateMeetingMutation } from "../../../hooks/useMeetings";
import { ROUTES } from "../../../constants/routes";

const schema = z.object({
  title: z.string().min(3, "Give your meeting a title"),
  description: z.string().optional(),
  scheduled_at: z.string().min(1, "Pick a date and time"),
  duration: z.string(),
  visibility: z.string(),
});

export default function CreateMeeting() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { duration: "30", visibility: "private" },
  });
  const createMeetingMutation = useCreateMeetingMutation();

  const onSubmit = (data) =>
    createMeetingMutation.mutate(data, {
      onSuccess: () => navigate(ROUTES.MEETINGS),
    });

  return (
    <div className="mx-auto max-w-2xl">
      <Header title="Schedule a meeting" subtitle="Set the details below and invite your team." />

      <form onSubmit={handleSubmit(onSubmit)} className="card space-y-5 p-6">
        <Input label="Meeting title" placeholder="Weekly sync" error={errors.title?.message} {...register("title")} />
        <Textarea label="Description (optional)" placeholder="What's this meeting about?" {...register("description")} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Date & time"
            type="datetime-local"
            error={errors.scheduled_at?.message}
            {...register("scheduled_at")}
          />
          <Select
            label="Duration"
            options={[
              { value: "15", label: "15 minutes" },
              { value: "30", label: "30 minutes" },
              { value: "60", label: "1 hour" },
              { value: "120", label: "2 hours" },
            ]}
            {...register("duration")}
          />
        </div>
        <Select
          label="Visibility"
          options={[
            { value: "private", label: "Private (invite only)" },
            { value: "team", label: "Team" },
            { value: "public", label: "Public" },
          ]}
          {...register("visibility")}
        />

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={() => navigate(ROUTES.MEETINGS)}>
            Cancel
          </Button>
          <Button type="submit" isLoading={createMeetingMutation.isPending}>
            Schedule meeting
          </Button>
        </div>
      </form>
    </div>
  );
}
