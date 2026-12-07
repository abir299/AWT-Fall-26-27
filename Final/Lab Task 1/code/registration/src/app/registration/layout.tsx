
import Link from "next/link";

export default function RegistrationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-900 text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/registration"
            className="text-xl font-bold"
          >
            AIUB Registration
          </Link>

          <div className="flex gap-6 font-medium">
            <Link
              href="/registration"
              className="hover:text-yellow-300"
            >
              Home
            </Link>

            <Link
              href="/registration/courses"
              className="hover:text-yellow-300"
            >
              Courses
            </Link>

            <Link
              href="/registration/register"
              className="hover:text-yellow-300"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {children}
      </main>
    </div>
  );
}
