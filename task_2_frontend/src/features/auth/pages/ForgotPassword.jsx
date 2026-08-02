import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { forgotPasswordSchema } from "../schemas/authSchemas";
import { useForgotPasswordMutation } from "../../../hooks/useAuth";
import { ROUTES } from "../../../constants/routes";

export default function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(forgotPasswordSchema) });
  const forgotPasswordMutation = useForgotPasswordMutation();

  const onSubmit = (data) => forgotPasswordMutation.mutate(data);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Forgot password</h1>
      <p className="mt-1 text-sm text-slate-500">We'll email you a link to reset it.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="you@company.com"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...register("email")}
        />
        <Button type="submit" className="w-full" size="lg" isLoading={forgotPasswordMutation.isPending}>
          Send reset link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Remembered it?{" "}
        <Link to={ROUTES.LOGIN} className="font-medium text-brand-600 hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
