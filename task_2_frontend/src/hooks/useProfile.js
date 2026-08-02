import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getProfile, updateProfile, uploadAvatar, changePassword } from "../services/profile.api";

const KEY = ["profile"];

export const useProfileQuery = () => useQuery({ queryKey: KEY, queryFn: getProfile });

export const useUpdateProfileMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      toast.success("Profile updated");
      queryClient.invalidateQueries({ queryKey: KEY });
    },
    onError: () => toast.error("Could not update profile"),
  });
};

export const useUploadAvatarMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: uploadAvatar,
    onSuccess: () => {
      toast.success("Avatar updated");
      queryClient.invalidateQueries({ queryKey: KEY });
    },
    onError: () => toast.error("Could not upload avatar"),
  });
};

export const useChangePasswordMutation = () =>
  useMutation({
    mutationFn: changePassword,
    onSuccess: () => toast.success("Password changed"),
    onError: () => toast.error("Could not change password"),
  });
