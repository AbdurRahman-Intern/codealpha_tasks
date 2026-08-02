import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import { queryKeys } from '../../../constants/queryKeys';
import { useAuth } from '../../../hooks/useAuth';

/**
 * Wraps the current-user fetch in React Query (cached under queryKeys.auth.me)
 * while AuthContext's `user` remains the source of truth for auth *state*
 * (isAuthenticated etc). Seeding with the context user avoids a duplicate
 * loading flash on the profile page.
 */
export const useCurrentUserQuery = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: authService.getCurrentUser,
    initialData: user,
    enabled: Boolean(user),
  });
};

export const useUpdateProfileMutation = () => {
  const queryClient = useQueryClient();
  const { updateUserLocally } = useAuth();

  return useMutation({
    mutationFn: (payload) => authService.updateProfile(payload),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(queryKeys.auth.me, updatedUser);
      updateUserLocally(updatedUser);
      toast.success('Profile updated successfully');
    },
    onError: (error) => {
      toast.error(error?.response?.data?.detail || 'Failed to update profile');
    },
  });
};

export const useChangePasswordMutation = () => {
  return useMutation({
    mutationFn: (payload) => authService.changePassword(payload),
    onSuccess: () => toast.success('Password changed successfully'),
    onError: (error) => {
      const apiErrors = error?.response?.data;
      const firstError = apiErrors ? Object.values(apiErrors)?.[0] : null;
      toast.error(Array.isArray(firstError) ? firstError[0] : firstError || 'Failed to change password');
    },
  });
};
