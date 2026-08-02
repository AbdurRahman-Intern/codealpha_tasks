import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../contexts/AuthContext";
import { forgotPassword, resetPassword } from "../services/auth.api";
import { ROUTES } from "../constants/routes";

export const useAuth = () => useAuthContext();

export const useLoginMutation = () => {
  const { login } = useAuthContext();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: login,
    onSuccess: () => {
      toast.success("Welcome back!");
      navigate(ROUTES.DASHBOARD);
    },
    onError: (error) => {
      toast.error(error?.response?.data?.detail || "Invalid email or password");
    },
  });
};

export const useRegisterMutation = () => {
  const { register } = useAuthContext();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: register,
    onSuccess: () => {
      toast.success("Account created!");
      navigate(ROUTES.DASHBOARD);
    },
    onError: (error) => {
      toast.error(error?.response?.data?.detail || "Could not create account");
    },
  });
};

export const useLogoutMutation = () => {
  const { logout } = useAuthContext();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      navigate(ROUTES.LOGIN);
    },
  });
};

export const useForgotPasswordMutation = () =>
  useMutation({
    mutationFn: forgotPassword,
    onSuccess: () => toast.success("Password reset link sent to your email"),
    onError: () => toast.error("Could not send reset link"),
  });

export const useResetPasswordMutation = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: resetPassword,
    onSuccess: () => {
      toast.success("Password updated. Please sign in.");
      navigate(ROUTES.LOGIN);
    },
    onError: () => toast.error("Reset link is invalid or expired"),
  });
};
