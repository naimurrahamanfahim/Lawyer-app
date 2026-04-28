import { useState } from "react";
import LawyerCard from "./LawyerCard";
import BookingModal from "./BookingModal";
import lawyersData from "../../data/lawyersData";

const Lawyers = () => {
  const [selectedLawyer, setSelectedLawyer] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);

  const visibleLawyers = lawyersData.slice(0, visibleCount);

  // 🔽 See More
  const handleSeeMore = () => {
    setVisibleCount((prev) =>
      prev + 6 > lawyersData.length ? lawyersData.length : prev + 6
    );
  };

  // 🔼 Show Less (Back)
  const handleShowLess = () => {
    setVisibleCount(6);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Available Lawyers ⚖️
      </h1>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {visibleLawyers.map((lawyer) => (
          <LawyerCard
            key={lawyer.id}
            lawyer={lawyer}
            onBook={setSelectedLawyer}
          />
        ))}
      </div>

      {/* Buttons */}
      <div className="text-center mt-8 flex justify-center gap-4">

        {/* See More */}
        {visibleCount < lawyersData.length && (
          <button
            onClick={handleSeeMore}
            className="px-6 py-2 bg-black text-white rounded-full hover:scale-105 transition"
          >
           Show More 
          </button>
        )}

        {/* Show Less / Back */}
        {visibleCount > 6 && (
          <button
            onClick={handleShowLess}
            className="px-6 py-2 bg-gray-500 text-white rounded-full hover:scale-105 transition"
          >
           Show Less 
          </button>
        )}

      </div>

      {/* Booking Modal */}
      {selectedLawyer && (
        <BookingModal
          lawyer={selectedLawyer}
          onClose={() => setSelectedLawyer(null)}
        />
      )}

    </div>
  );
};

export default Lawyers;