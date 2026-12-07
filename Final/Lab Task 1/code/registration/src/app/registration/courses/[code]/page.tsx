
import { initialCourses, student, MAX_SEATS } from "../../data";
import { notFound } from "next/navigation";
export const instant = false;
type CourseDetailsProps = {
  params: Promise<{
    code: string;
  }>;
};

export default async function CourseDetailsPage({
  params,
}: CourseDetailsProps) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const missingPrerequisite = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  const isEligible = !missingPrerequisite;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-blue-900">
          Course Details
        </h1>

        <p className="mt-2 text-gray-600">
          Complete information about the selected course.
        </p>
      </div>

      <div className="rounded-xl bg-white p-8 shadow">
        <h2 className="mb-6 text-2xl font-bold text-gray-800">
          {course.name}
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Course Code</p>
            <p className="font-semibold text-gray-800">
              {course.code}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Credits</p>
            <p className="font-semibold text-gray-800">
              {course.credits}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Prerequisite</p>
            <p className="font-semibold text-gray-800">
              {course.prereq.length > 0
                ? course.prereq.join(", ")
                : "None"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Enrolled Seats</p>
            <p className="font-semibold text-gray-800">
              {course.enrolled}/{MAX_SEATS}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t pt-6">
          {isEligible ? (
            <div className="rounded-lg bg-green-100 p-4 text-green-800">
              <h3 className="font-bold">Eligible</h3>
              <p>You have completed all prerequisites for this course.</p>
            </div>
          ) : (
            <div className="rounded-lg bg-red-100 p-4 text-red-800">
              <h3 className="font-bold">Not eligible</h3>
              <p>
                Missing prerequisite: {missingPrerequisite}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
