import { useEffect, useState } from "react";

const Home = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className="text-white">

      {/* 🌟 MAIN CONTENT WRAPPER */}
      <div className="py-16 space-y-20 shadow-2xl">

        {/* 💼 ABOUT SECTION */}
        <section className="max-w-7xl mx-auto px-6 text-center bg-gradient-to-r from-blue-900 to-gray-900 rounded-3xl shadow-2xl py-16">

          <h2
            className={`text-4xl font-bold mb-6 transition-all duration-700 ${
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            আমাদের সম্পর্কে ⚖️
          </h2>

          <p
            className={`text-gray-300 max-w-3xl mx-auto leading-relaxed transition-all duration-700 delay-150 ${
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            আমরা একটি পেশাদার আইন প্রতিষ্ঠান, যারা সততা, স্বচ্ছতা এবং দক্ষতার সাথে উচ্চমানের আইনি সেবা প্রদান করি।
            আমাদের লক্ষ্য হলো ক্লায়েন্টদের অধিকার রক্ষা করা এবং সঠিক আইনি সমাধান প্রদান করা।
          </p>

          {/* 📊 STATS */}
          <div className="grid md:grid-cols-3 gap-6 mt-12 bg-gradient-to-r from-blue-900 to-gray-900 p-10 rounded-3xl shadow-2xl">

            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md 
              shadow-lg hover:shadow-2xl hover:shadow-blue-500/30 
              hover:scale-105 transition">
              <h3 className="text-3xl font-bold">120+</h3>
              <p className="text-gray-300 mt-2">Cases Won</p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md 
              shadow-lg hover:shadow-2xl hover:shadow-purple-500/30 
              hover:scale-105 transition">
              <h3 className="text-3xl font-bold">50+</h3>
              <p className="text-gray-300 mt-2">Expert Lawyers</p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md 
              shadow-lg hover:shadow-2xl hover:shadow-green-500/30 
              hover:scale-105 transition">
              <h3 className="text-3xl font-bold">10+</h3>
              <p className="text-gray-300 mt-2">Years Experience</p>
            </div>

          </div>

        </section>

        {/* ✨ WHY CHOOSE US */}
        <section className="max-w-7xl mx-auto px-6 text-center bg-gradient-to-r from-blue-900 to-gray-900 rounded-3xl shadow-2xl py-16">

          <h2
            className={`text-4xl font-bold mb-6 transition-all duration-700 delay-200 ${
              show ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            “কেন আমাদের বেছে নেবেন?” ⚖️
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto mb-12">
            আমরা আপনাকে বিশ্বস্ত এবং অভিজ্ঞ আইনজীবীদের সাথে যুক্ত করি, যাতে আপনি সঠিক আইনি সহায়তা পেতে পারেন।
          </p>

          {/* 🧠 FEATURE CARDS */}
          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-black/30 p-6 rounded-xl 
              shadow-md hover:shadow-xl hover:shadow-white/10 
              hover:bg-black/50 transition">
              <h3 className="text-xl font-bold mb-2">⚡ দ্রুত সেবা</h3>
              <p className="text-gray-400 text-sm">
                দ্রুত ও কার্যকর আইনি সমাধান প্রদান করি।
              </p>
            </div>

            <div className="bg-black/30 p-6 rounded-xl 
              shadow-md hover:shadow-xl hover:shadow-white/10 
              hover:bg-black/50 transition">
              <h3 className="text-xl font-bold mb-2">🤝 বিশ্বাসযোগ্যতা</h3>
              <p className="text-gray-400 text-sm">
                শতভাগ স্বচ্ছতা ও আস্থা বজায় রাখা হয়।
              </p>
            </div>

            <div className="bg-black/30 p-6 rounded-xl 
              shadow-md hover:shadow-xl hover:shadow-white/10 
              hover:bg-black/50 transition">
              <h3 className="text-xl font-bold mb-2">⚖️ অভিজ্ঞ টিম</h3>
              <p className="text-gray-400 text-sm">
                দক্ষ ও অভিজ্ঞ আইন বিশেষজ্ঞদের টিম।
              </p>
            </div>

          </div>

        </section>

      </div>

      {/* 📌 SPACE BEFORE FOOTER */}
     

    </div>
  );
};

export default Home;