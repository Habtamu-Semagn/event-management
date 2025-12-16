import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CalendarDays,
  MapPin,
  Users,
  X,
  Clock,
  Mail,
  Phone,
  CheckCircle,
  Calendar,
  Download,
} from "lucide-react";
import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function DiscoverPage() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registeredEvents, setRegisteredEvents] = useState(new Set());
  const [showRegistrationSuccess, setShowRegistrationSuccess] = useState(false);

  // Function to handle event registration
  const handleRegisterEvent = (event) => {
    if (!registeredEvents.has(event.id)) {
      setRegisteredEvents((prev) => new Set([...prev, event.id]));
      setShowRegistrationSuccess(true);

      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowRegistrationSuccess(false);
      }, 3000);

      // In a real app, this would make an API call to register the user
      console.log(`Registered for event: ${event.title}`);
    }
  };

  // Function to generate calendar file
  const handleAddToCalendar = (event) => {
    // Parse date and time for calendar format
    const eventDate = new Date(event.date + " " + event.time.split(" - ")[0]);
    const endTime = event.time.split(" - ")[1];
    const eventEndDate = new Date(event.date + " " + endTime);

    // Format dates for ICS file
    const formatDate = (date) => {
      return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    };

    // Create ICS content
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//UniEvents//Event Calendar//EN
BEGIN:VEVENT
UID:${event.id}@unievents.edu.et
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(eventDate)}
DTEND:${formatDate(eventEndDate)}
SUMMARY:${event.title}
DESCRIPTION:${event.fullDescription.replace(/\n/g, "\\n")}
LOCATION:${event.location}
ORGANIZER:CN=${event.organizer}:MAILTO:${event.contact}
STATUS:CONFIRMED
TRANSP:OPAQUE
END:VEVENT
END:VCALENDAR`;

    // Create and download the file
    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${event.title
      .replace(/[^a-z0-9]/gi, "_")
      .toLowerCase()}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  const events = [
    {
      id: 1,
      title: "Computer Science Symposium 2024",
      description:
        "Annual symposium featuring cutting-edge research presentations by CS students and faculty members.",
      fullDescription:
        "Join us for the annual Computer Science Symposium where undergraduate and graduate students present their latest research findings. This year's theme focuses on artificial intelligence, machine learning, and their applications in solving real-world problems. The event will feature keynote speakers from leading tech companies, poster sessions, and networking opportunities with industry professionals.",
      date: "March 15, 2024",
      time: "9:00 AM - 5:00 PM",
      location: "Engineering Building, Room 101",
      attendees: 150,
      price: "Free",
      organizer: "CS Department",
      contact: "cs.events@university.edu",
      phone: "(555) 123-4567",
      image:
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=200&fit=crop",
      agenda: [
        "9:00 AM - Registration & Coffee",
        "10:00 AM - Keynote: AI in Healthcare",
        "11:30 AM - Student Research Presentations",
        "1:00 PM - Lunch & Networking",
        "2:30 PM - Industry Panel Discussion",
        "4:00 PM - Poster Session",
        "5:00 PM - Closing Remarks",
      ],
    },
    {
      id: 2,
      title: "Spring Campus Festival",
      description:
        "Celebrate spring with live music, food trucks, games, and activities for the entire university community.",
      fullDescription:
        "Welcome spring with our annual campus festival! This year's celebration features live performances from local bands, diverse food trucks offering cuisines from around the world, interactive games, art installations by student artists, and fun activities for all ages. It's the perfect opportunity to unwind, meet new people, and celebrate our vibrant campus community.",
      date: "April 20, 2024",
      time: "12:00 PM - 8:00 PM",
      location: "Main Quad",
      attendees: 800,
      price: "Free",
      organizer: "Student Activities Board",
      contact: "activities@university.edu",
      phone: "(555) 987-6543",
      image:
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=200&fit=crop",
      agenda: [
        "12:00 PM - Festival Opens",
        "12:30 PM - Food Trucks & Vendors",
        "2:00 PM - Live Music Begins",
        "3:30 PM - Art & Craft Activities",
        "5:00 PM - Student Band Performances",
        "6:30 PM - Community Games",
        "8:00 PM - Festival Closes",
      ],
    },
    {
      id: 3,
      title: "Career Fair 2024",
      description:
        "Connect with top employers and explore internship and job opportunities across various industries.",
      fullDescription:
        "The annual Career Fair brings together over 100 companies from various industries including technology, healthcare, finance, education, and non-profit sectors. Students and recent graduates can explore full-time positions, internships, and co-op opportunities. The event includes company booths, on-the-spot interviews, resume reviews, and career counseling sessions. Dress professionally and bring multiple copies of your resume.",
      date: "May 10, 2024",
      time: "10:00 AM - 4:00 PM",
      location: "Student Union Ballroom",
      attendees: 500,
      price: "Free",
      organizer: "Career Services Center",
      contact: "careers@university.edu",
      phone: "(555) 456-7890",
      image:
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop",
      agenda: [
        "10:00 AM - Fair Opens",
        "10:30 AM - Company Presentations",
        "12:00 PM - Networking Lunch",
        "1:00 PM - Resume Review Sessions",
        "2:30 PM - Mock Interviews",
        "3:30 PM - Career Counseling",
        "4:00 PM - Fair Closes",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Discover Campus Events
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Find and join exciting events happening on campus. From academic
            conferences to social gatherings, discover your next university
            experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search campus events..."
              className="px-4 py-2 rounded-lg text-blue-900 flex-1"
            />
            <Button className="bg-white text-blue-600 hover:bg-blue-50">
              Search
            </Button>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-blue-800">
          Featured Campus Events
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <Card
              key={event.id}
              className={`overflow-hidden hover:shadow-lg transition-shadow ${
                registeredEvents.has(event.id) ? "ring-2 ring-green-500" : ""
              }`}
            >
              <div className="h-48 bg-gray-200 overflow-hidden relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                {registeredEvents.has(event.id) && (
                  <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Registered
                  </div>
                )}
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{event.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {event.description}
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {event.attendees} attendees
                  </div>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-lg font-bold text-blue-600">
                    {event.price}
                  </span>
                  <Button onClick={() => setSelectedEvent(event)}>
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Categories Section */}
      <div className="bg-blue-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 text-blue-800">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Academic",
              "Social",
              "Sports",
              "Career",
              "Arts & Culture",
              "Student Organizations",
              "Research",
              "Workshops",
            ].map((category) => (
              <Button
                key={category}
                variant="outline"
                className="h-16 text-lg border-blue-300 text-blue-700 hover:bg-blue-100"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Registration Success Notification */}
      {showRegistrationSuccess && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          <span>Successfully registered for event!</span>
        </div>
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-blue-800 mb-2">
                    {selectedEvent.title}
                  </h2>
                  <div className="flex items-center gap-4 text-sm text-blue-600">
                    <div className="flex items-center gap-1">
                      <CalendarDays className="w-4 h-4" />
                      {selectedEvent.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {selectedEvent.time}
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedEvent(null)}
                  className="flex items-center gap-1"
                >
                  <X className="w-4 h-4" />
                  Close
                </Button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div>
                    <img
                      src={selectedEvent.image}
                      alt={selectedEvent.title}
                      className="w-full h-64 object-cover rounded-lg mb-6"
                    />

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-semibold text-blue-800 mb-2">
                          Event Details
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-blue-600" />
                            <span>{selectedEvent.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-blue-600" />
                            <span>
                              {selectedEvent.attendees} expected attendees
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-4 h-4 text-center text-blue-600">
                              💰
                            </span>
                            <span className="font-semibold text-blue-600">
                              {selectedEvent.price}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-blue-800 mb-2">
                          Contact Information
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <strong>Organizer:</strong>{" "}
                            {selectedEvent.organizer}
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-blue-600" />
                            <a
                              href={`mailto:${selectedEvent.contact}`}
                              className="text-blue-600 hover:underline"
                            >
                              {selectedEvent.contact}
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-blue-600" />
                            <a
                              href={`tel:${selectedEvent.phone}`}
                              className="text-blue-600 hover:underline"
                            >
                              {selectedEvent.phone}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div>
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-blue-800 mb-3">
                        About This Event
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {selectedEvent.fullDescription}
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-blue-800 mb-3">
                        Event Schedule
                      </h3>
                      <div className="space-y-2">
                        {selectedEvent.agenda.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-3 p-2 bg-blue-50 rounded"
                          >
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-blue-800">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        className={`flex-1 ${
                          registeredEvents.has(selectedEvent.id)
                            ? "bg-green-600 hover:bg-green-700"
                            : "bg-blue-600 hover:bg-blue-700"
                        }`}
                        onClick={() => handleRegisterEvent(selectedEvent)}
                        disabled={registeredEvents.has(selectedEvent.id)}
                      >
                        {registeredEvents.has(selectedEvent.id) ? (
                          <>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Registered
                          </>
                        ) : (
                          "Register for Event"
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        className="border-blue-600 text-blue-600 hover:bg-blue-50"
                        onClick={() => handleAddToCalendar(selectedEvent)}
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Add to Calendar
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
