import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 sm:p-10 max-w-md w-full text-center space-y-4">
        <div className="text-5xl font-black text-blue-600">404</div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
          Page Not Found
        </h1>
        <p className="text-sm text-gray-500">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
