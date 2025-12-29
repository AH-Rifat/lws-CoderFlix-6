// app/components/NotFound.js
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white bg-gray-900">
      <h1 className="text-4xl font-bold mb-4">404 - Video Not Found</h1>
      <p className="text-lg text-gray-400 mb-8">
        The video you are looking for does not exist or has been moved.
      </p>
      <Link href="/">
        <p className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-md text-lg font-semibold transition-colors">
          Go Home
        </p>
      </Link>
    </div>
  );
}
