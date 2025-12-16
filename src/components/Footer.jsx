import { NavLink } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <NavLink
              to="/"
              className="text-2xl font-bold text-white mb-4 block"
            >
              UniEvents
            </NavLink>
            <p className="text-black text-left mb-4 max-w-md">
              Enhancing university life through seamless event management.
              Connect students, faculty, and staff through engaging campus
              experiences.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-black hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-black hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-black hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-black hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-left">
              <li>
                <NavLink
                  to="/"
                  className="text-black hover:text-slate-700 transition-colors"
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/discover"
                  className="text-black hover:text-slate-700 transition-colors"
                >
                  Discover Events
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className="text-black hover:text-slate-700 transition-colors"
                >
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/login"
                  className="text-black hover:text-slate-700 transition-colors"
                >
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashboard"
                  className="text-black hover:text-slate-700 transition-colors"
                >
                  Dashboard
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-300" />
                <span className="text-black text-sm">
                  Poly Campus
                  <br />
                  Bahir dar, Ethiopia
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-300" />
                <a
                  href="tel:+251911234567"
                  className="text-black hover:text-white transition-colors text-sm"
                >
                  +251 91 123 4567
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-300" />
                <a
                  href="mailto:info@unievents.edu.et"
                  className="text-black hover:text-white transition-colors text-sm"
                >
                  info@unievents.edu.et
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-blue-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-black text-sm mb-4 md:mb-0">
            © 2024 UniEvents. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-black hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-black hover:text-white transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-black hover:text-white transition-colors"
            >
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
