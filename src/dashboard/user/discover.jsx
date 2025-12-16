import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { useState } from "react";
import { Input } from "../../components/ui/input";
import { useNavigate } from "react-router-dom";

const events = [
  {
    id: 1,
    title: "AI & Machine Learning Workshop",
    date: "Dec 20, 2025",
    location: "Tech Hub Ethiopia",
  },
  {
    id: 2,
    title: "Cybersecurity Awareness Seminar",
    date: "Jan 15, 2026",
    location: "SafeNet Org",
  },
  {
    id: 3,
    title: "Startup Pitch Event",
    date: "Feb 10, 2026",
    location: "Innovators Inc",
  },
];

export default function Discover() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Discover Events</h1>
      <Input
        placeholder="Search events..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="mb-4"
      />
      <div className="flex flex-wrap gap-6">
        {filteredEvents.map((event) => (
          <Card key={event.id} className="flex w-fit">
            <CardHeader className="text-left">
              <CardTitle>{event.title}</CardTitle>
              <CardDescription>Date: {event.date}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col text-left">
              <p className="text-sm text-gray-500">
                Location: {event.location}
              </p>
              <div className="actions flex justify-end gap-4 mt-4">
                <Button
                  variant="default"
                  onClick={() => navigate("/dashboard/user/event-details")}
                >
                  View Details
                </Button>
                <Button variant="secondary">Add to Favorites</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
