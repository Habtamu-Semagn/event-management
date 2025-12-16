import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../components/ui/card";

const EventDetails = () => {
  const navigate = useNavigate();

  return (
    <div className="event-details p-6 space-y-6">
      <h1 className="text-2xl font-bold">Event Details</h1>
      <Card className="shadow-md">
        <CardHeader className="space-y-2">
          <CardTitle className="text-left">Event Name</CardTitle>
          <CardDescription className="text-left">
            Date: January 1, 2026
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-600 text-left">Location: Event Venue</p>
          <p className="text-gray-600 text-left">
            Description: This is a detailed description of the event.
          </p>
        </CardContent>
      </Card>
      <div className="actions flex gap-4">
        <Button variant="default">Buy Tickets</Button>
        <Button variant="secondary" onClick={() => navigate("/dashboard/user")}>
          Back to Discover
        </Button>
      </div>
    </div>
  );
};

export default EventDetails;
