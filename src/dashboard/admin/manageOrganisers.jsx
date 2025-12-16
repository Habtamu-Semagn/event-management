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
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";
import { Input } from "../../components/ui/input";

export default function ManageOrganisers() {
  const [organisers, setOrganisers] = useState([
    { name: "John Doe", email: "john.doe@example.com", phone: "+123456789" },
    {
      name: "Jane Smith",
      email: "jane.smith@example.com",
      phone: "+987654321",
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentOrganiserIndex, setCurrentOrganiserIndex] = useState(null);
  const [organiserData, setOrganiserData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    console.log("target:", e.target.value);
    setOrganiserData({ ...organiserData, [name]: value });
  };

  const openAddModal = () => {
    setOrganiserData({ name: "", email: "", phone: "" });
    setIsEditMode(false);
    setIsDialogOpen(true);
  };

  const openEditModal = (index) => {
    setOrganiserData(organisers[index]);
    setCurrentOrganiserIndex(index);
    setIsEditMode(true);
    setIsDialogOpen(true);
  };

  const saveOrganiser = () => {
    if (isEditMode) {
      const updatedOrganisers = [...organisers];
      updatedOrganisers[currentOrganiserIndex] = organiserData;
      setOrganisers(updatedOrganisers);
    } else {
      setOrganisers([...organisers, organiserData]);
    }
    setIsDialogOpen(false);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Manage Organisers</h1>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {isEditMode ? "Edit Organiser" : "Add New Organiser"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <Input
                placeholder="Enter name"
                name="name"
                value={organiserData.name}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <Input
                placeholder="Enter email"
                name="email"
                value={organiserData.email}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <Input
                placeholder="Enter phone number"
                name="phone"
                value={organiserData.phone}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              className="cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={saveOrganiser}
              className="cursor-pointer"
            >
              {isEditMode ? "Save Changes" : "Add"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {organisers.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 space-y-4">
          <p className="text-gray-500">
            There are no organisers. Add the first organiser.
          </p>
          <Button
            variant="default"
            onClick={openAddModal}
            className="cursor-pointer"
          >
            Add Organiser
          </Button>
        </div>
      ) : (
        <Table>
          <TableCaption></TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="text-left">Name</TableHead>
              <TableHead className="text-left">Email</TableHead>
              <TableHead className="text-left">Phone</TableHead>
              <TableHead className="text-left">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {organisers.map((organiser, index) => (
              <TableRow key={index}>
                <TableCell className="text-left">{organiser.name}</TableCell>
                <TableCell className="text-left">{organiser.email}</TableCell>
                <TableCell className="text-left">{organiser.phone}</TableCell>
                <TableCell className="text-left">
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => openEditModal(index)}
                      className="cursor-pointer"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() =>
                        setOrganisers(organisers.filter((_, i) => i !== index))
                      }
                      className="cursor-pointer"
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <Button
        variant="default"
        onClick={openAddModal}
        className="cursor-pointer"
      >
        Add Organiser
      </Button>
    </div>
  );
}
