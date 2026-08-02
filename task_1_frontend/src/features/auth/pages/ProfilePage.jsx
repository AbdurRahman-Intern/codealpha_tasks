import React from 'react';
import { useForm } from 'react-hook-form';
import { User, Mail, Lock, Camera } from 'lucide-react';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Avatar from '../../../components/ui/Avatar';
import { useAuth } from '../../../hooks/useAuth';
import {
  useCurrentUserQuery,
  useUpdateProfileMutation,
  useChangePasswordMutation,
} from '../hooks/useProfile';

const ProfilePage = () => {
  const { user } = useAuth();
  const { data: currentUser } = useCurrentUserQuery();
  const updateProfile = useUpdateProfileMutation();
  const changePassword = useChangePasswordMutation();


  const profileForm = useForm({
    values: {
      first_name: user?.data?.first_name || '',
      last_name: user?.data?.last_name || '',
      username: user?.data?.username || '',
      email: user?.data?.email || '',
      bio: user?.data?.bio || '',
    },
  });

  const passwordForm = useForm({
    defaultValues: { old_password: '', new_password: '', confirm_new_password: '' },
  });
  const newPassword = passwordForm.watch('new_password');

  const onAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('profile_image', file);
    updateProfile.mutate(formData);
  };

  const onProfileSubmit = (values) => updateProfile.mutate(values);

  const onPasswordSubmit = (values) => {
    changePassword.mutate(
      { old_password: values.old_password, new_password: values.new_password },
      { onSuccess: () => passwordForm.reset() }
    );
  };

  // console.log(user)
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar src={user?.data?.profile_image} name={user?.data?.first_name + " " + user?.data?.last_name || user?.username} size="lg" />
            <label className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-accent-500 flex items-center justify-center cursor-pointer hover:bg-accent-600 transition-colors">
              <Camera className="w-3 h-3 text-white" />
              <input type="file" accept="image/*" className="hidden" onChange={onAvatarChange} />
            </label>
          </div>
          <div>
            <h2 className="font-display font-semibold text-ink">{user?.data?.first_name + " " + user?.data?.last_name || user?.username}</h2>
            <p className="text-sm text-ink-faint">{user?.email}</p>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="font-display font-semibold text-ink mb-4">Profile details</h3>
        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Full name"
              icon={User}
              error={profileForm.formState.errors.first_name?.message}
              {...profileForm.register('first_name', { required: 'First Name is required' })}
            />
            <Input
              label="Full name"
              icon={User}
              error={profileForm.formState.errors.last_name?.message}
              {...profileForm.register('last_name', { required: 'First Name is required' })}
            />
            <Input
              label="Username"
              icon={User}
              error={profileForm.formState.errors.username?.message}
              {...profileForm.register('username', { required: 'Username is required' })}
            />
          </div>
          <Input
            label="Email"
            type="email"
            icon={Mail}
            error={profileForm.formState.errors.email?.message}
            {...profileForm.register('email', { required: 'Email is required' })}
          />
          <div className="flex justify-end">
            <Button type="submit" isLoading={updateProfile.isPending}>
              Save changes
            </Button>
          </div>
        </form>
      </Card>

      <Card>
        <h3 className="font-display font-semibold text-ink mb-4">Change password</h3>
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
          <Input
            label="Current password"
            type="password"
            icon={Lock}
            error={passwordForm.formState.errors.old_password?.message}
            {...passwordForm.register('old_password', { required: 'Current password is required' })}
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="New password"
              type="password"
              icon={Lock}
              error={passwordForm.formState.errors.new_password?.message}
              {...passwordForm.register('new_password', {
                required: 'New password is required',
                minLength: { value: 8, message: 'At least 8 characters' },
              })}
            />
            <Input
              label="Confirm new password"
              type="password"
              icon={Lock}
              error={passwordForm.formState.errors.confirm_new_password?.message}
              {...passwordForm.register('confirm_new_password', {
                validate: (value) => value === newPassword || 'Passwords do not match',
              })}
            />
          </div>
          <div className="flex justify-end">
            <Button type="submit" variant="secondary" isLoading={changePassword.isPending}>
              Update password
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default ProfilePage;
