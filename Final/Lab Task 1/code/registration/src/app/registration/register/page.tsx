
"use client";
import CourseRow from "../components/CourseRow";
import RegisteredList from "../components/RegisteredList";
import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS } from "../data";

type Course = {
  code: string;
  name: string;
  credits: number;
  prereq: string[];
  enrolled: number;
};

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registeredCourses, setRegisteredCourses] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");

  const totalCredits = courses
    .filter((course) => registeredCourses.includes(course.code))
    .reduce((total, course) => total + course.credits, 0);

  function handleRegister(courseCode: string) {
    setMessage("");
    setMessageType("");

    const course = courses.find((c) => c.code === courseCode);

    if (!course) return;

    // 1. Duplicate validation
    if (registeredCourses.includes(courseCode)) {
      setMessage("You have already registered for this course.");
      setMessageType("error");
      return;
    }

    // 2. Prerequisite validation
    const missingPrerequisite = course.prereq.find(
      (prereq) => !student.completed.includes(prereq)
    );

    if (missingPrerequisite) {
      setMessage(`Prerequisite missing: ${missingPrerequisite}`);
      setMessageType("error");
      return;
    }

    // 3. Seat validation
    if (course.enrolled >= MAX_SEATS) {
      setMessage("Sorry! No seats available for this course.");
      setMessageType("error");
      return;
    }

    // 4. Credit validation
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage("Credit limit exceeded! Maximum allowed credits: 17.");
      setMessageType("error");
      return;
    }

    // Successful registration
    setRegisteredCourses((previous) => [...previous, courseCode]);

    setCourses((previous) =>
      previous.map((c) =>
        c.code === courseCode
          ? { ...c, enrolled: c.enrolled + 1 }
          : c
      )
    );

    setMessage(`${course.name} registered successfully!`);
    setMessageType("success");
  }

  function handleDrop(courseCode: string) {
    const course = courses.find((c) => c.code === courseCode);

    if (!course || !registeredCourses.includes(courseCode)) return;

    setRegisteredCourses((previous) =>
      previous.filter((code) => code !== courseCode)
    );

    setCourses((previous) =>
      previous.map((c) =>
        c.code === courseCode
          ? { ...c, enrolled: c.enrolled - 1 }
          : c
      )
    );

    setMessage(`${course.name} dropped successfully!`);
    setMessageType("success");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Course Registration
        </h1>
        <p className="mt-2 text-gray-600">
          Select courses for your current semester.
        </p>
      </div>

      {/* Student and credit information */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Student</p>
          <h2 className="mt-2 font-bold text-gray-900">{student.name}</h2>
          <p className="text-sm text-gray-600">{student.id}</p>
        </div>

        <div className="rounded-lg bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Registered Credits</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-700">
            {totalCredits} / {MAX_CREDITS}
          </h2>
        </div>

        <div className="rounded-lg bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Registered Courses</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-700">
            {registeredCourses.length}
          </h2>
        </div>
      </div>

      {/* Latest message */}
      {message && (
        <div
          className={`rounded-lg p-4 font-medium ${
            messageType === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {message}
        </div>
      )}

      {/* Available courses */}
      <section className="overflow-hidden rounded-lg bg-white shadow">
        <div className="border-b p-5">
          <h2 className="text-xl font-bold text-gray-900">
            Available Courses
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-4">Course Code</th>
                <th className="p-4">Course Name</th>
                <th className="p-4">Credits</th>
                <th className="p-4">Seats</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
  {courses.map((course) => (
    <CourseRow
      key={course.code}
      course={course}
      maxSeats={MAX_SEATS}
      isRegistered={registeredCourses.includes(course.code)}
      onTake={handleRegister}
      onDrop={handleDrop}
    />
  ))}
</tbody>
          </table>
        </div>
      </section>

      {/* Registered courses */}
      <RegisteredList
  courses={courses.filter((course) =>
    registeredCourses.includes(course.code)
  )}
  onDrop={handleDrop}
/>
    </div>
  );
}
