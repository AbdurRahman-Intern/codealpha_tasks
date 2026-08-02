import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Mail, Lock, User } from 'lucide-react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { useAuth } from '../../../hooks/useAuth';
import { ROUTES } from '../../../constants/routes';

const RegisterPage = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { full_name: '', username: '', email: '', password: '', confirm_password: '' },
  });

  const password = watch('password');

  const onSubmit = async (values) => {
    console.log(values)
    try {
      const data = await registerUser(values);
      if (data.access) {
        toast.success('Account created!');
        navigate(ROUTES.DASHBOARD, { replace: true });
      } else {
        toast.success('Account created — please log in.');
        navigate(ROUTES.LOGIN, { replace: true });
      }
    } catch (error) {
      const apiErrors = error?.response?.data;
      const firstError =
        apiErrors && typeof apiErrors === 'object'
          ? Object.values(apiErrors)?.[0]?.[0] || Object.values(apiErrors)?.[0]
          : null;
      toast.error(firstError || 'Registration failed. Please try again.');
    }
  };

  return (
    <>
      <h2 className="font-display text-xl font-semibold text-ink mb-1">Create your account</h2>
      <p className="text-sm text-ink-muted mb-6">Start organizing your team's work today.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="First name"
          icon={User}
          placeholder="Jane Doe"
          error={errors.full_name?.message}
          {...register('first_name', { required: 'First name is required' })}
        />
        <Input
          label="Last name"
          icon={User}
          placeholder="Jane Doe"
          error={errors.full_name?.message}
          {...register('last_name', { required: 'Last Name is required' })}
        />
        <Input
          label="Username"
          icon={User}
          placeholder="janedoe"
          error={errors.username?.message}
          {...register('username', { required: 'Username is required', minLength: { value: 3, message: 'At least 3 characters' } })}
        />
        <Input
          label="Email"
          type="email"
          icon={Mail}
          placeholder="you@company.com"
          error={errors.email?.message}
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
          })}
        />
        <Input
          label="Password"
          type="password"
          icon={Lock}
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password', {
            required: 'Password is required',
            minLength: { value: 8, message: 'At least 8 characters' },
          })}
        />
        <Input
          label="Confirm password"
          type="password"
          icon={Lock}
          placeholder="••••••••"
          error={errors.confirm_password?.message}
          {...register('confirm_password', {
            required: 'Please confirm your password',
            validate: (value) => value === password || 'Passwords do not match',
          })}
        />
        <Button type="submit" fullWidth isLoading={isSubmitting}>
          Create account
        </Button>
      </form>

      <p className="text-center text-sm text-ink-muted mt-6">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="text-accent-400 font-medium hover:text-accent-300">
          Log in
        </Link>
      </p>
    </>
  );
};

export default RegisterPage;
