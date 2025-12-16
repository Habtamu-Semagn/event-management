import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Textarea } from "../../components/ui/textarea";
import { Button } from "../../components/ui/button";
import { useState } from "react";

export default function CreateEvent() {
  const [isFree, setIsFree] = useState("");

  const handleTicketChange = (event) => {
    const value = event.target.value;
    setIsFree(value === "free" || value === "");
  };
  return (
    <>
      <Card className="flex text-start ">
        <CardHeader>
          <Textarea placeholder="enter the  event title here." />
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="enter the event description."
            className="mb-5"
          />
          <input type="file" accept="image/*" />
          {/* <img src="https://cdn.vectorstock.com/i/500p/59/67/colorful-event-spectrum-word-sign-vector-48365967.jpg" /> */}
          <div className="my-10 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-full sm:w-1/3">
                <select
                  name="ticketType"
                  id="ticket-select"
                  onChange={handleTicketChange}
                  className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="free">Free</option>
                  <option value="paid">Paid</option>
                </select>
              </div>

              {isFree && (
                <div className="w-full sm:w-2/3">
                  {/* Your other form inputs */}
                </div>
              )}
            </div>
          </div>
          {isFree || (
            <div>
              Regular: <input type="text" />
              <br />
              <br />
              VIP: <input type="text" />
            </div>
          )}
        </CardContent>
        <Button className="m-5 cursor-pointer">Submit</Button>
      </Card>
    </>
  );
}
