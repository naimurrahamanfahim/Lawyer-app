const LawyerCard = ({ lawyer, onBook }) => {
  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-600     border  rounded-xl p-4 shadow hover:shadow-lg transition">

      <img
        src={lawyer.image}
        alt={lawyer.name}
        className="w-full h-48 object-cover rounded-lg mb-3"
      />

      <h2 className="text-xl text-gray-300 font-bold">{lawyer.name}</h2>
      <p className="text-gray-400">{lawyer.specialty}</p>

      <button
        onClick={() => onBook(lawyer)}
        className="mt-3 bg-black text-white px-4 py-2 rounded"
      >
        Book Now
      </button>

    </div>
  );
};

export default LawyerCard;