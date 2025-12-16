import { NavLink } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Target, Heart, Zap } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function AboutPage() {
  const features = [
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Campus Integration",
      description:
        "Seamlessly integrate with university systems, academic calendars, and campus resources for better event management.",
    },
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Student-Centric Design",
      description:
        "Built specifically for university communities with features that cater to students, faculty, and staff needs.",
    },
    {
      icon: <Heart className="w-8 h-8 text-blue-600" />,
      title: "Academic Community",
      description:
        "Foster academic collaboration and campus engagement through educational and social events.",
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Real-time Campus Updates",
      description:
        "Keep the university community informed with instant notifications about campus events and activities.",
    },
  ];

  const team = [
    {
      name: "Dr. Hanan Tadesse",
      role: "Director of Student Engagement",
      description:
        "Former university administrator passionate about enhancing campus life through technology.",
      image:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face",
    },
    {
      name: "Prof. Dawit Mekonnen",
      role: "Technical Lead",
      description:
        "Computer Science professor building innovative solutions for academic communities.",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    },
    {
      name: "Meron Alemayehu",
      role: "UX Designer",
      description:
        "Alumni focused on creating intuitive experiences for university stakeholders.",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About UniEvents
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            We're dedicated to enhancing university life through seamless event
            management. Our platform connects students, faculty, and staff,
            fostering a vibrant campus community through engaging academic and
            social experiences.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-blue-800">
              Our Mission
            </h2>
            <p className="text-lg text-blue-600 mb-8">
              We believe that university events have the power to enhance
              education, build communities, and create lasting academic and
              social connections. Our platform is designed to make it easier
              than ever to discover, create, and manage meaningful campus
              experiences.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-blue-800">
                  For Faculty & Staff
                </h3>
                <p className="text-blue-600">
                  Comprehensive tools to organize academic conferences,
                  workshops, and campus-wide events. Streamline event management
                  from planning to execution.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-blue-800">
                  For Students
                </h3>
                <p className="text-blue-600">
                  Discover academic opportunities, social events, and career
                  development activities. Connect with peers and engage in
                  meaningful campus experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Makes Us Different
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">2K+</div>
              <div className="text-blue-200">Campus Events</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25K+</div>
              <div className="text-blue-200">Student Participants</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-blue-200">Universities</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-200">Campus Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-blue-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-blue-800">
            Ready to Enhance Your Campus?
          </h2>
          <p className="text-lg text-blue-600 mb-8 max-w-2xl mx-auto">
            Join universities worldwide who trust UniEvents to create engaging
            academic and social experiences for their campus communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <NavLink to="/login">
              <Button size="lg" className="px-8 bg-blue-600 hover:bg-blue-700">
                Start Creating Campus Events
              </Button>
            </NavLink>
            <NavLink to="/discover">
              <Button
                variant="outline"
                size="lg"
                className="px-8 border-blue-600 text-blue-600 hover:bg-blue-100"
              >
                Discover Campus Events
              </Button>
            </NavLink>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
