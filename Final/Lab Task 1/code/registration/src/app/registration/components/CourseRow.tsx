
type Course = {
  code: string;
  name: string;
  credits: number;
  prereq: string[];
  enrolled: number;
};

type CourseRowProps = {
  course: Course;
  maxSeats: number;
  isRegistered: boolean;
  onTake: (code: string) => void;
  onDrop: (code: string) => void;
};

export default function CourseRow({
  course,
  maxSeats,
  isRegistered,
  onTake,
}: CourseRowProps) {
  return (
    <tr className="border-t">
      <td className="p-4 font-semibold text-gray-900">
        {course.code}
      </td>

      <td className="p-4 text-gray-700">{course.name}</td>

      <td className="p-4 text-gray-700">{course.credits}</td>

      <td className="p-4 text-gray-700">
        {course.enrolled}/{maxSeats}
      </td>

      <td className="p-4">
        <button
          onClick={() => onTake(course.code)}
          className={`rounded-md px-4 py-2 font-medium text-white ${
            isRegistered
              ? "bg-gray-500 hover:bg-gray-600"
              : "bg-blue-700 hover:bg-blue-800"
          }`}
        >
          Take
        </button>
      </td>
    </tr>
  );
}
