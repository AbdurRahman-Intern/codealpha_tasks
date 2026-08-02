import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { registerSchema } from "../schemas/authSchemas";
import { useRegisterMutation } from "../../../hooks/useAuth";
import { ROUTES } from "../../../constants/routes";

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(registerSchema) });
  const registerMutation = useRegisterMutation();

  const onSubmit = (data) => {
    console.log("Register data:", data);
    registerMutation.mutate(data)
  };

  const onError = (errors) => {
    console.log("Form errors:", errors);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create your account</h1>
      <p className="mt-1 text-sm text-slate-500">Start hosting meetings in minutes.</p>

      <form onSubmit={handleSubmit(onSubmit, onError)} className="mt-8 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="First name"
            placeholder="Abdur"
            leftIcon={<User className="h-4 w-4" />}
            error={errors.first_name?.message}
            {...register("first_name")}
          />
          <Input
            label="Last name"
            placeholder="Rahman"
            leftIcon={<User className="h-4 w-4" />}
            error={errors.last_name?.message}
            {...register("last_name")}
          />
        </div>
        <Input
          label="User name"
          placeholder="abdurrahman"
          leftIcon={<User className="h-4 w-4" />}
          error={errors.username?.message}
          {...register("username")}
        />
        <Input
          label="Email"
          type="email"
          placeholder="you@company.com"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.password?.message}
          {...register("password")}
        />
        <Input
          label="Confirm password"
          type="password"
          placeholder="••••••••"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.confirm_password?.message}
          {...register("confirm_password")}
        />
        <Button type="submit" className="w-full" size="lg" isLoading={registerMutation.isPending}>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to={ROUTES.LOGIN} className="font-medium text-brand-600 hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
