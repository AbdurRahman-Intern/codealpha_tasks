import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayout from "../layouts/AuthLayout";

import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import ForgotPassword from "../features/auth/pages/ForgotPassword";
import ResetPassword from "../features/auth/pages/ResetPassword";

import Dashboard from "../features/dashboard/pages/Dashboard";
import MeetingList from "../features/meetings/pages/MeetingList";
import MeetingDetails from "../features/meetings/pages/MeetingDetails";
import CreateMeeting from "../features/meetings/pages/CreateMeeting";
import VideoCallPage from "../features/meetings/pages/VideoCallPage";
import ChatPage from "../features/chat/pages/ChatPage";
import WhiteboardPage from "../features/whiteboard/pages/WhiteboardPage";
import FilesPage from "../features/files/pages/FilesPage";
import ProfilePage from "../features/profile/pages/ProfilePage";
import SettingsPage from "../features/profile/pages/SettingsPage";

import NotFound from "../pages/NotFound";
import { ROUTES } from "../constants/routes";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public / guest-only routes */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.REGISTER} element={<Register />} />
          <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
          <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />
        </Route>
      </Route>

      {/* Full-screen video call room (no dashboard chrome) */}
      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.VIDEO_CALL} element={<VideoCallPage />} />
      </Route>

      {/* Authenticated dashboard routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          <Route path={ROUTES.MEETINGS} element={<MeetingList />} />
          <Route path={ROUTES.CREATE_MEETING} element={<CreateMeeting />} />
          <Route path={ROUTES.MEETING_DETAILS} element={<MeetingDetails />} />
          <Route path={ROUTES.CHAT} element={<ChatPage />} />
          <Route path={ROUTES.WHITEBOARD} element={<WhiteboardPage />} />
          <Route path={ROUTES.FILES} element={<FilesPage />} />
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
        </Route>
      </Route>

      <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
    </Routes>
  );
}
