
import Link from "next/link";
import { Search, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-blue-50">
      <div className="mx-auto max-w-7xl px-6 py-20 text-center md:py-28">
        {/* Heading */}
        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
          Find Your Next
          <span className="text-blue-600"> Career Opportunity</span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Discover thousands of job opportunities, connect with leading
          employers, and take the next step in your professional journey.
        </p>

        {/* Search Form */}
        <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-3 rounded-xl bg-white p-4 shadow-lg md:flex-row">
          {/* Job Search */}
          <div className="flex flex-1 items-center gap-3 rounded-lg border border-gray-200 px-4 py-3">
            <Search className="h-5 w-5 text-gray-400" />

            <input
              type="text"
              placeholder="Job title or keyword"
              className="w-full bg-transparent text-gray-700 outline-none"
            />
          </div>

          {/* Location Search */}
          <div className="flex flex-1 items-center gap-3 rounded-lg border border-gray-200 px-4 py-3">
            <MapPin className="h-5 w-5 text-gray-400" />

            <input
              type="text"
              placeholder="City or location"
              className="w-full bg-transparent text-gray-700 outline-none"
            />
          </div>

          {/* Search Button */}
          <Link
            href="/jobs"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Search className="h-5 w-5" />
            Search Jobs
          </Link>
        </div>

        {/* Popular Searches */}
        <div className="mt-6 text-sm text-gray-500">
          <span className="font-semibold text-gray-700">
            Popular searches:
          </span>{" "}
          React Developer, UI/UX Designer, Software Engineer, Accountant
        </div>
      </div>
    </section>
  );
}
