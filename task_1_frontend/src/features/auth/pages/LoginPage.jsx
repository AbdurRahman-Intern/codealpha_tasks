import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Mail, Lock } from 'lucide-react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { useAuth } from '../../../hooks/useAuth';
import { ROUTES } from '../../../constants/routes';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || ROUTES.DASHBOARD;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { username: '', password: '' } });

  const onSubmit = async (values) => {
    try {
      await login(values);
      toast.success('Welcome back!');
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const message =
        error?.response?.data?.detail ||
        error?.response?.data?.non_field_errors?.[0] ||
        'Invalid email or password.';
      toast.error(message);
    }
  };

  return (
    <>
      <h2 className="font-display text-xl font-semibold text-ink mb-1">Welcome back</h2>
      <p className="text-sm text-ink-muted mb-6">Log in to continue to your workspace.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="User Name"
          type="text"
          icon={Mail}
          placeholder="abdur"
          error={errors.username?.message}
          {...register('username', {
            required: 'User Name is required',
          })}
        />
        <Input
          label="Password"
          type="password"
          icon={Lock}
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password', { required: 'Password is required' })}
        />
        <Button type="submit" fullWidth isLoading={isSubmitting}>
          Log in
        </Button>
      </form>

      <p className="text-center text-sm text-ink-muted mt-6">
        Don't have an account?{' '}
        <Link to={ROUTES.REGISTER} className="text-accent-400 font-medium hover:text-accent-300">
          Sign up
        </Link>
      </p>
    </>
  );
};

export default LoginPage;
