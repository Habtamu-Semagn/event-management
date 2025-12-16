import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";

const tickets = [
  {
    id: 1,
    eventName: "AI & Machine Learning Workshop",
    date: "Dec 20, 2025",
    location: "Tech Hub Ethiopia",
    ticketType: "VIP",
  },
  {
    id: 2,
    eventName: "Cybersecurity Awareness Seminar",
    date: "Jan 15, 2026",
    location: "SafeNet Org",
    ticketType: "General Admission",
  },
];

const MyTickets = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-4">My Tickets</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tickets.map((ticket) => (
          <Card key={ticket.id} className="shadow-lg border border-gray-200">
            <CardHeader className="text-left space-y-2">
              <CardTitle className="text-xl font-semibold">
                {ticket.eventName}
              </CardTitle>
              <CardDescription className="text-sm text-gray-500">
                Date: {ticket.date}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-left space-y-2">
              <p className="text-sm text-gray-600">
                Location: {ticket.location}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Ticket Type:</span>
                <Badge variant="outline" className="text-xs font-medium">
                  {ticket.ticketType}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MyTickets;
