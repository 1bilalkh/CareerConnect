
"use client";

import { useState, type FormEvent, Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
  ArrowLeft,
  BriefcaseBusiness,
  Upload,
  CheckCircle,
} from "lucide-react";

import { jobs } from "@/data/jobs";

function ApplyForm() {
  const params = useParams<{ id: string }>();

  const job = jobs.find((item) => item.id === Number(params.id));

  const [message, setMessage] = useState("");
  const [cvName, setCvName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const cv = formData.get("cv") as File;

    if (!cv || cv.size === 0) {
      setMessage("Please upload your CV.");
      return;
    }

    if (cv.type !== "application/pdf") {
      setMessage("Please upload your CV in PDF format.");
      return;
    }

    if (cv.size > 5 * 1024 * 1024) {
      setMessage("Your CV must be smaller than 5 MB.");
      return;
    }

    setMessage(
      "Form completed successfully! Actual application submission will be enabled after backend integration."
    );
  }

  if (!job) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
        <h1 className="text-3xl font-bold text-gray-900">
          Job Not Found
        </h1>

        <Link href="/jobs" className="mt-6 text-blue-600 hover:underline">
          Back to Jobs
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          href={`/jobs/${job.id}`}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Job Details
        </Link>

        <section className="mt-8 rounded-xl border bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <BriefcaseBusiness className="h-8 w-8 text-blue-600" />

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Apply for this Job
              </h1>

              <p className="mt-1 text-gray-500">
                {job.title} at {job.company}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-lg bg-blue-50 p-5">
            <h2 className="font-semibold text-gray-900">{job.title}</h2>
            <p className="mt-1 text-sm text-gray-600">{job.company}</p>
            <p className="mt-2 text-sm text-gray-600">{job.location}</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-gray-700">
                Phone Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="coverLetter" className="mb-2 block text-sm font-semibold text-gray-700">
                Cover Letter
              </label>
              <textarea
                id="coverLetter"
                name="coverLetter"
                rows={5}
                placeholder="Tell the employer why you are suitable for this job..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="cv" className="mb-2 block text-sm font-semibold text-gray-700">
                Upload Your CV (PDF, maximum 5 MB) *
              </label>

              <label
                htmlFor="cv"
                className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-8 text-center transition hover:border-blue-500"
              >
                <Upload className="h-8 w-8 text-blue-600" />

                <span className="mt-3 font-medium text-gray-700">
                  Click to upload your CV
                </span>

                <span className="mt-1 text-sm text-gray-500">
                  PDF format only
                </span>

                {cvName && (
                  <span className="mt-3 text-sm font-semibold text-green-600">
                    {cvName}
                  </span>
                )}
              </label>

              <input
                id="cv"
                name="cv"
                type="file"
                accept=".pdf,application/pdf"
                required
                className="sr-only"
                onChange={(event) => {
                  setCvName(event.target.files?.[0]?.name || "");
                  setMessage("");
                }}
              />
            </div>

            {message && (
              <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <CheckCircle className="h-5 w-5" />
              Submit Application
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default function ApplyPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center">
          Loading application form...
        </div>
      }
    >
      <ApplyForm />
    </Suspense>
  );
}
