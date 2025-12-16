import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { useState } from "react";

// Admin page to approve or reject events
export default function ManageEvents() {
  // Dummy data (acts like database)
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "AI & Machine Learning Workshop",
      organizer: "Tech Hub Ethiopia",
      status: "pending",
    },
    {
      id: 2,
      title: "Cybersecurity Awareness Seminar",
      organizer: "SafeNet Org",
      status: "approved",
    },
    {
      id: 3,
      title: "Startup Pitch Event",
      organizer: "Innovators Inc",
      status: "rejected",
    },
  ]);

  // Approve event
  const approveEvent = (id) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id ? { ...event, status: "approved" } : event
      )
    );
  };

  // Reject event
  const rejectEvent = (id) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id ? { ...event, status: "rejected" } : event
      )
    );
  };

  // Delete rejected event3
  const deleteEvent = (id) => {
    setEvents((prevEvents) => prevEvents.filter((event) => event.id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page title */}
      <h1 className="text-2xl font-bold">Manage Events</h1>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Event List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableCaption></TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="text-left">Event Title</TableHead>
                <TableHead className="text-left">Organizer</TableHead>
                <TableHead className="text-left">Status</TableHead>
                <TableHead className="text-left">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="text-left">{event.title}</TableCell>
                  <TableCell className="text-left">{event.organizer}</TableCell>
                  <TableCell className="text-left capitalize">
                    {event.status}
                  </TableCell>
                  <TableCell className="text-left space-x-2">
                    {event.status === "pending" && (
                      <>
                        <Button
                          onClick={() => approveEvent(event.id)}
                          variant="default"
                          className="cursor-pointer bg-emerald-500 hover:bg-emerald-600 text-white"
                        >
                          Approve
                        </Button>
                        <Button
                          onClick={() => rejectEvent(event.id)}
                          variant="destructive"
                          className="cursor-pointer"
                        >
                          Reject
                        </Button>
                      </>
                    )}

                    {event.status === "rejected" && (
                      <>
                        <Button disabled className="cursor-not-allowed">
                          Rejected
                        </Button>
                        <Button
                          onClick={() => deleteEvent(event.id)}
                          variant="outline"
                          className="cursor-pointer"
                        >
                          Delete
                        </Button>
                      </>
                    )}

                    {event.status === "approved" && (
                      <span className="text-green-600 font-semibold">
                        Approved
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
