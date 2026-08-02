import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "react-router-dom";
import { Lock } from "lucide-react";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { resetPasswordSchema } from "../schemas/authSchemas";
import { useResetPasswordMutation } from "../../../hooks/useAuth";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(resetPasswordSchema) });
  const resetPasswordMutation = useResetPasswordMutation();

  const onSubmit = (data) => resetPasswordMutation.mutate({ ...data, token });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Set a new password</h1>
      <p className="mt-1 text-sm text-slate-500">Choose something you haven't used before.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <Input
          label="New password"
          type="password"
          placeholder="••••••••"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.password?.message}
          {...register("password")}
        />
        <Input
          label="Confirm new password"
          type="password"
          placeholder="••••••••"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <Button type="submit" className="w-full" size="lg" isLoading={resetPasswordMutation.isPending}>
          Reset password
        </Button>
      </form>
    </div>
  );
}
