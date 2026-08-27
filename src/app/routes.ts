import { createBrowserRouter } from "react-router";
import Root from "./layouts/Root";
import Login from "./pages/Login";
import AccessDenied from "./pages/AccessDenied";

// Admin Portal
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminSlots from "./pages/admin/AdminSlots";
import AdminResources from "./pages/admin/AdminResources";
import AdminAuditLogs from "./pages/admin/AdminAuditLogs";
import AdminSettings from "./pages/admin/AdminSettings";

// Faculty Portal
import FacultyLayout from "./layouts/FacultyLayout";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import FacultyApprovals from "./pages/faculty/FacultyApprovals";
import FacultyScheduling from "./pages/faculty/FacultyScheduling";
import FacultyEvents from "./pages/faculty/FacultyEvents";
import FacultyEventDetails from "./pages/faculty/FacultyEventDetails";
import FacultyReports from "./pages/faculty/FacultyReports";
import FacultyCertificates from "./pages/faculty/FacultyCertificates";
import FacultySettings from "./pages/faculty/FacultySettings";

// Club Lead Portal
import ClubLeadLayout from "./layouts/ClubLeadLayout";
import ClubLeadDashboard from "./pages/club-lead/ClubLeadDashboard";
import ClubLeadScheduling from "./pages/club-lead/ClubLeadScheduling";
import ClubLeadEvents from "./pages/club-lead/ClubLeadEvents";
import ClubLeadEventDetails from "./pages/club-lead/ClubLeadEventDetails";
import ClubLeadParticipants from "./pages/club-lead/ClubLeadParticipants";
import ClubLeadPayments from "./pages/club-lead/ClubLeadPayments";
import ClubLeadSettings from "./pages/club-lead/ClubLeadSettings";

// Student Portal
import StudentLayout from "./layouts/StudentLayout";
import StudentHome from "./pages/student/StudentHome";
import StudentEvents from "./pages/student/StudentEvents";
import StudentEventDetails from "./pages/student/StudentEventDetails";
import StudentRegistrations from "./pages/student/StudentRegistrations";
import StudentCertificates from "./pages/student/StudentCertificates";
import StudentProfile from "./pages/student/StudentProfile";
import NotFound from "./pages/NotFound";
import RouteErrorBoundary from "./components/RouteErrorBoundary";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    ErrorBoundary: RouteErrorBoundary,
    children: [
      { index: true, Component: Login },
      { path: "access-denied", Component: AccessDenied },
      
      // Admin Portal Routes
      {
        path: "admin",
        Component: AdminLayout,
        children: [
          { index: true, Component: AdminDashboard },
          { path: "analytics", Component: AdminAnalytics },
          { path: "slots", Component: AdminSlots },
          { path: "resources", Component: AdminResources },
          { path: "audit-logs", Component: AdminAuditLogs },
          { path: "settings", Component: AdminSettings },
        ],
      },
      
      // Faculty Portal Routes
      {
        path: "faculty",
        Component: FacultyLayout,
        children: [
          { index: true, Component: FacultyDashboard },
          { path: "approvals", Component: FacultyApprovals },
          { path: "scheduling", Component: FacultyScheduling },
          { path: "events", Component: FacultyEvents },
          { path: "events/:id", Component: FacultyEventDetails },
          { path: "reports", Component: FacultyReports },
          { path: "certificates", Component: FacultyCertificates },
          { path: "settings", Component: FacultySettings },
        ],
      },
      
      // Club Lead Portal Routes
      {
        path: "club-lead",
        Component: ClubLeadLayout,
        children: [
          { index: true, Component: ClubLeadDashboard },
          { path: "scheduling", Component: ClubLeadScheduling },
          { path: "events", Component: ClubLeadEvents },
          { path: "events/:id", Component: ClubLeadEventDetails },
          { path: "participants", Component: ClubLeadParticipants },
          { path: "payments", Component: ClubLeadPayments },
          { path: "settings", Component: ClubLeadSettings },
        ],
      },
      
      // Student Portal Routes
      {
        path: "student",
        Component: StudentLayout,
        children: [
          { index: true, Component: StudentHome },
          { path: "events", Component: StudentEvents },
          { path: "events/:id", Component: StudentEventDetails },
          { path: "registrations", Component: StudentRegistrations },
          { path: "certificates", Component: StudentCertificates },
          { path: "profile", Component: StudentProfile },
        ],
      },
      
      // Catch-all route for 404
      { path: "*", Component: NotFound },
    ],
  },
]);
