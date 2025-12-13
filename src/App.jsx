import "./App.css";
import UserLayout from "./dashboard/userLayout";
import { Route, Routes } from "react-router-dom";
import OrganiserDashboard from "./dashboard/organiserDashboard";
import CreateEvent from "./dashboard/createEvent";
import { EventManagement } from "./dashboard/eventmanagement";
import HomePage from "./pages/homePage";
import Login from "./pages/login";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<OrganiserDashboard />} />
          <Route path="/dashboard/create-event" element={<CreateEvent />} />
          <Route
            path="/dashboard/eventmanagement"
            element={<EventManagement />}
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
