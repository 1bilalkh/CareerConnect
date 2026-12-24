import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Information */}
          <div>
            <Link href="/" className="text-2xl font-bold text-white">
              CareerConnect
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Connecting talented professionals with leading employers. Discover
              opportunities and build your future with CareerConnect.
            </p>

            <div className="mt-6 flex gap-5 text-sm">
              <a href="#" className="hover:text-white">
                Facebook
              </a>
              <a href="#" className="hover:text-white">
                LinkedIn
              </a>
              <a href="#" className="hover:text-white">
                Twitter
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white">Quick Links</h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/jobs">Find Jobs</Link>
              </li>
              <li>
                <Link href="/companies">Companies</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
            </ul>
          </div>

          {/* Job Seekers */}
          <div>
            <h3 className="font-semibold text-white">For Job Seekers</h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/register">Create Account</Link>
              </li>
              <li>
                <Link href="/login">Login</Link>
              </li>
              <li>
                <Link href="/jobs">Browse Jobs</Link>
              </li>
              <li>
                <Link href="/dashboard">My Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-semibold text-white">Contact Us</h3>

            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-400" />
                support@careerconnect.com
              </li>

              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-400" />
                +92 300 0000000
              </li>

              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-blue-400" />
                Karachi, Pakistan
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        {/* Copyright */}
        <div className="mt-14 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
         &copy; 2026 CareerConnect. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
