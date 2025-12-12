import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Button } from "./components/ui/button";
import UserLayout from "./dashboard/userLayout";
import { Route, Routes } from "react-router-dom";
import OrganiserDashboard from "./dashboard/organiserDashboard";
import CreateEvent from "./dashboard/createEvent";
import { EventManagement } from "./dashboard/eventmanagement";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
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
