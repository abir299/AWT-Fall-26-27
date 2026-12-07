
import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-xl bg-white p-8 shadow">
        <h1 className="mb-3 text-3xl font-bold text-blue-900">
          AIUB Course Registration System
        </h1>

        <p className="text-gray-600">
          Welcome to the AIUB online course registration portal.
        </p>
      </section>

      <section className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold text-gray-800">
          Student Information
        </h2>

        <p className="mb-2 text-gray-700">
          <strong>Name:</strong> {student.name}
        </p>

        <p className="mb-4 text-gray-700">
          <strong>Student ID:</strong> {student.id}
        </p>

        <h3 className="mb-2 font-semibold text-gray-800">
          Completed Courses
        </h3>

        <div className="flex flex-wrap gap-2">
          {student.completed.map((course) => (
            <span
              key={course}
              className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-800"
            >
              {course}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-5 text-xl font-bold text-gray-800">
          Registration Rules
        </h2>

        <div className="space-y-4">
          <div className="rounded-lg bg-blue-50 p-4">
            <h3 className="font-semibold text-blue-900">
              1. No Duplicate Courses
            </h3>
            <p className="text-gray-700">
              You cannot register for a course more than once.
            </p>
          </div>

          <div className="rounded-lg bg-blue-50 p-4">
            <h3 className="font-semibold text-blue-900">
              2. Prerequisite Requirement
            </h3>
            <p className="text-gray-700">
              You must complete all prerequisites before taking a course.
            </p>
          </div>

          <div className="rounded-lg bg-blue-50 p-4">
            <h3 className="font-semibold text-blue-900">
              3. Seat Availability
            </h3>
            <p className="text-gray-700">
              A course cannot be taken when all {MAX_SEATS} seats are occupied.
            </p>
          </div>

          <div className="rounded-lg bg-blue-50 p-4">
            <h3 className="font-semibold text-blue-900">
              4. Credit Limit
            </h3>
            <p className="text-gray-700">
              You can register for a maximum of {MAX_CREDITS} credits.
            </p>
          </div>
        </div>

        <div className="mt-7 text-center">
          <Link
            href="/registration/register"
            className="inline-block rounded-lg bg-blue-900 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Start Registration
          </Link>
        </div>
      </section>
    </div>
  );
}
