import { Link } from "react-router-dom";

export const Banner = () => {
  return (
     <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
          
          {/* Left Content */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Find the Best Lawyers for Your Case ⚖️
            </h1>
            <p className="text-gray-300 mb-6">
              সহজে অভিজ্ঞ আইনজীবী খুঁজুন, অ্যাপয়েন্টমেন্ট বুক করুন এবং আপনার আইনি সমস্যার দ্রুত সমাধান পান।
            </p>

            <div className="flex gap-4">
              <Link
                to="/lawyers"
                className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Find Lawyers
              </Link>

              <Link
                to="/about"
                className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1">
            <img
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f"
              alt="Lawyer"
              className="rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </section>
      </div>
  )
}
