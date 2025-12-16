import "./App.css";
import { Route, Routes } from "react-router-dom";
import OrganiserDashboard from "./dashboard/organiser/organiserDashboard";
import CreateEvent from "./dashboard/organiser/createEvent";
import { EventManagement } from "./dashboard/organiser/eventmanagement";
import HomePage from "./pages/homePage";
import Login from "./pages/login";
import SignupPage from "./pages/signup";
import OrganiserLayout from "./dashboard/organiser/organiserLayout";
import UserLayout from "./dashboard/user/userLayout";
import AdminLayout from "./dashboard/admin/adminLayout";
import ManageEvents from "./dashboard/admin/manageEvents";
import ManageOrganisers from "./dashboard/admin/manageOrganisers";
import AdminDashboard from "./dashboard/admin/adminDashboard";
import Discover from "./dashboard/user/discover";
import EventDetails from "./dashboard/user/eventDetails";
import MyTickets from "./dashboard/user/myTickets";
import DiscoverPage from "./pages/discoverPage";
import AboutPage from "./pages/aboutPage";
import UserDashboard from "./dashboard/user/userDashboard";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route element={<OrganiserLayout />}>
          <Route path="/dashboard/organiser" element={<OrganiserDashboard />} />
          <Route
            path="/dashboard/organiser/create-event"
            element={<CreateEvent />}
          />
          <Route
            path="/dashboard/organiser/eventmanagement"
            element={<EventManagement />}
          />
        </Route>
        <Route element={<AdminLayout />}>
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route
            path="/dashboard/admin/manage-organisers"
            element={<ManageOrganisers />}
          />
          <Route
            path="/dashboard/admin/manage-events"
            element={<ManageEvents />}
          />
        </Route>
        <Route element={<UserLayout />}>
          <Route path="/dashboard/user" element={<UserDashboard />} />
          <Route
            path="/dashboard/user/discover-events"
            element={<Discover />}
          />
          <Route
            path="/dashboard/user/event-details"
            element={<EventDetails />}
          />
          <Route path="/dashboard/user/my-tickets" element={<MyTickets />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
