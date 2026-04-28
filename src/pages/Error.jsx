import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white px-6 text-center">
      
      <h1 className="text-7xl font-extrabold text-blue-500 mb-4">
        404
      </h1>

      <h2 className="text-2xl md:text-3xl font-semibold mb-3">
        Oops! Page Not Found 😢
      </h2>

      <p className="text-gray-400 mb-6 max-w-md">
        আপনি যে পেজটি খুঁজছেন তা পাওয়া যায়নি। হয়তো URL ভুল অথবা পেজটি সরানো হয়েছে।
      </p>

      <Link
        to="/"
        className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        🔙 Back to Home
      </Link>
    </div>
  );
};

export default Error;