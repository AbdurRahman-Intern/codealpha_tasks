import { useRef } from "react";
import { useForm } from "react-hook-form";
import { Camera } from "lucide-react";
import Header from "../../../components/layout/Header";
import Input from "../../../components/ui/Input";
import Textarea from "../../../components/ui/Textarea";
import Button from "../../../components/ui/Button";
import Avatar from "../../../components/ui/Avatar";
import Loader from "../../../components/ui/Loader";
import { useProfileQuery, useUpdateProfileMutation, useUploadAvatarMutation } from "../../../hooks/useProfile";

export default function ProfilePage() {
  const { data: profile, isLoading } = useProfileQuery();
  const updateProfileMutation = useUpdateProfileMutation();
  const uploadAvatarMutation = useUploadAvatarMutation();
  const fileInputRef = useRef(null);

  const { register, handleSubmit } = useForm({ values: profile });

  if (isLoading) return <Loader fullscreen label="Loading profile..." />;

  const onSubmit = (data) => updateProfileMutation.mutate(data);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("avatar", file);
    uploadAvatarMutation.mutate(formData);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Header title="Profile" subtitle="Manage your public profile information." />

      <div className="card p-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="relative">
            <Avatar name={profile?.fullName} src={profile?.avatarUrl} size="lg" />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white shadow"
              aria-label="Change avatar"
            >
              <Camera className="h-3.5 w-3.5" />
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handleAvatarChange} />
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{profile?.fullName}</p>
            <p className="text-sm text-slate-500">{profile?.email}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Full name" {...register("fullName")} />
          <Input label="Email" type="email" disabled {...register("email")} />
          <Input label="Job title" {...register("jobTitle")} />
          <Textarea label="Bio" {...register("bio")} />
          <div className="flex justify-end">
            <Button type="submit" isLoading={updateProfileMutation.isPending}>
              Save changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
