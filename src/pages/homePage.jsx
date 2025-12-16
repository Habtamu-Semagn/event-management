import { NavLink } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div>
      <Header />

      {/* Hero Section */}
      <div className="text-neutral py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            University Events Made Easy
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            The premier platform for creating, managing, and discovering
            university events. Connect students, faculty, and staff through
            engaging campus experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <NavLink
              to="/login"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Started
            </NavLink>
            <NavLink
              to="/discover"
              className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Discover Events
            </NavLink>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-blue-800">
            Why Choose UniEvents?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎓</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-blue-800">
                Student-Focused
              </h3>
              <p className="text-blue-600">
                Designed specifically for university communities with features
                that matter to students and faculty.
              </p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-blue-800">
                Academic Integration
              </h3>
              <p className="text-blue-600">
                Seamlessly integrate with academic calendars, course schedules,
                and campus resources.
              </p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-blue-800">
                Campus Community
              </h3>
              <p className="text-blue-600">
                Foster connections between students, faculty, and staff through
                engaging campus events.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access for Development */}
      <div className="py-8 bg-blue-50 border-t border-blue-200">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4 text-blue-800">
            Links to dashboard for testing purpose
          </h2>
          <div className="flex gap-10">
            <NavLink
              to="/dashboard/user"
              className="text-blue-600 underline hover:text-blue-800"
            >
              Go to User
            </NavLink>
            <NavLink
              to="/dashboard/organiser"
              className="text-blue-600 underline hover:text-blue-800"
            >
              Go to Organiser
            </NavLink>
            <NavLink
              to="/dashboard/admin"
              className="text-blue-600 underline hover:text-blue-800"
            >
              Go to Admin
            </NavLink>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
