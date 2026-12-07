
import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-blue-900">
          Offered Courses
        </h1>
        <p className="mt-2 text-gray-600">
          All courses offered this semester at AIUB.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="p-4">Course Code</th>
              <th className="p-4">Course Name</th>
              <th className="p-4">Credits</th>
              <th className="p-4">Prerequisite</th>
              <th className="p-4">Seats</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {initialCourses.map((course) => (
              <tr
                key={course.code}
                className="border-b hover:bg-blue-50"
              >
                <td className="p-4 font-semibold text-blue-700">
                  <Link
                    href={`/registration/courses/${course.code.replace(" ", "-")}`}
                    className="hover:underline"
                  >
                    {course.code}
                  </Link>
                </td>

                <td className="p-4 text-gray-800">
                  {course.name}
                </td>

                <td className="p-4 text-gray-700">
                  {course.credits}
                </td>

                <td className="p-4 text-gray-700">
                  {course.prereq.length > 0
                    ? course.prereq.join(", ")
                    : "None"}
                </td>

                <td className="p-4 text-gray-700">
                  {course.enrolled}/{MAX_SEATS}
                </td>

                <td className="p-4">
                  {course.enrolled === MAX_SEATS ? (
                    <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                      FULL
                    </span>
                  ) : (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                      {MAX_SEATS - course.enrolled} seats left
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-gray-500">
        Total courses offered: {initialCourses.length}
      </p>
    </div>
  );
}
