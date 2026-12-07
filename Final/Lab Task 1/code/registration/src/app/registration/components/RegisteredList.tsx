


type RegisteredCourse = {
  code: string;
  name: string;
  credits: number;
};

type RegisteredListProps = {
  courses: RegisteredCourse[];
  onDrop: (code: string) => void;
};

export default function RegisteredList({
  courses,
  onDrop,
}: RegisteredListProps) {
  return (
    <section className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-4 text-xl font-bold text-gray-900">
        My Registered Courses
      </h2>

      {courses.length === 0 ? (
        <p className="text-gray-500">
          You have not registered for any courses yet.
        </p>
      ) : (
        <div className="space-y-3">
          {courses.map((course) => (
            <div
              key={course.code}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div>
                <p className="font-semibold text-gray-900">
                  {course.code} - {course.name}
                </p>
                <p className="text-sm text-gray-500">
                  {course.credits} Credits
                </p>
              </div>

              <button
                onClick={() => onDrop(course.code)}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Drop
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
