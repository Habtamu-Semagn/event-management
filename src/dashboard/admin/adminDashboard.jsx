import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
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

export default function AdminDashboard() {
  return (
    <div className="p-6 space-y-8 text-left">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Overview Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Total Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">150</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$5,000</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">10</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Activities</h2>
        <Table>
          <TableCaption></TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="text-left text-sm font-medium">
                Activity
              </TableHead>
              <TableHead className="text-left text-sm font-medium">
                Date
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="text-left text-sm">
                Event "Tech Conference" created
              </TableCell>
              <TableCell className="text-left text-sm">Dec 15, 2025</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="text-left text-sm">
                User "John Doe" registered
              </TableCell>
              <TableCell className="text-left text-sm">Dec 14, 2025</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex space-x-4">
          <Button variant="outline" className="cursor-pointer">
            View All Users
          </Button>
          <Button variant="default" className="cursor-pointer">
            Create New Event
          </Button>
          <Button variant="destructive" className="cursor-pointer">
            Delete All Events
          </Button>
        </div>
      </div>
    </div>
  );
}
