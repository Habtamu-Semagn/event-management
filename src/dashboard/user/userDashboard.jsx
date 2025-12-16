import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [isOpenModal, setIsOpenModal] = useState(false);
  return (
    <div className="p-6 space-y-6 bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Manage your events and tickets easily.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* My Events */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <h2 className="font-medium text-lg">My Events</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            View your upcoming and past events.
          </p>
          <button
            onClick={() => navigate("/dashboard/user/discover-events")}
            className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:underline"
          >
            View Events →
          </button>
        </div>

        {/* My Tickets */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <h2 className="font-medium text-lg">My Tickets</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Access and manage your tickets.
          </p>
          <button
            onClick={() => navigate("/dashboard/user/my-tickets")}
            className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:underline"
          >
            View Tickets →
          </button>
        </div>

        {/* Profile */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <h2 className="font-medium text-lg">Profile</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Update your personal information.
          </p>
          <button className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:underline">
            Edit Profile →
          </button>
        </div>
      </div>
    </div>
  );
}
