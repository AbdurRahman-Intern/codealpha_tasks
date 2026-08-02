import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Moon, Sun, Bell, Shield } from "lucide-react";
import Header from "../../../components/layout/Header";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { useThemeContext } from "../../../contexts/ThemeContext";
import { useChangePasswordMutation } from "../../../hooks/useProfile";

const passwordSchema = z
  .object({
    currentPassword: z.string().min(6, "Enter your current password"),
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function SettingsPage() {
  const { theme, toggleTheme } = useThemeContext();
  const changePasswordMutation = useChangePasswordMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(passwordSchema) });

  const onSubmit = (data) => changePasswordMutation.mutate(data, { onSuccess: () => reset() });

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Header title="Settings" subtitle="Manage your preferences and account security." />

      <div className="card p-6">
        <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
          {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />} Appearance
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Dark mode</p>
            <p className="text-xs text-slate-500">Switch between light and dark themes.</p>
          </div>
          <Button variant="secondary" onClick={toggleTheme}>
            {theme === "dark" ? "Switch to light" : "Switch to dark"}
          </Button>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
          <Bell className="h-4 w-4" /> Notifications
        </h3>
        {["Email notifications", "Meeting reminders", "Chat mentions"].map((label) => (
          <label key={label} className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 py-3 first:border-t-0">
            <span className="text-sm text-slate-700 dark:text-slate-200">{label}</span>
            <input type="checkbox" defaultChecked className="h-4 w-4 accent-brand-600" />
          </label>
        ))}
      </div>

      <div className="card p-6">
        <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
          <Shield className="h-4 w-4" /> Change password
        </h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Current password" type="password" error={errors.currentPassword?.message} {...register("currentPassword")} />
          <Input label="New password" type="password" error={errors.newPassword?.message} {...register("newPassword")} />
          <Input label="Confirm new password" type="password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
          <div className="flex justify-end">
            <Button type="submit" isLoading={changePasswordMutation.isPending}>
              Update password
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
