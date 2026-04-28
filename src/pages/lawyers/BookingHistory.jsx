import { useState, useEffect } from "react";
import { getBookings, deleteBooking } from "../../utils/bookingStorage";

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);

  const loadData = () => {
    setBookings(getBookings());
  };

  useEffect(() => {
    loadData();
  }, []);

  // 🗑️ delete handler
  const handleDelete = (id) => {
    deleteBooking(id);
    loadData(); // refresh UI
    alert("Booking deleted 🗑️");
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        🧾 Booking History
      </h1>

      {bookings.length === 0 ? (
        <p className="text-gray-500">No bookings found 😢</p>
      ) : (
        <div className="grid gap-4  md:grid-cols-2 lg:grid-cols-3">
          {bookings.map((b) => (
            <div key={b.id} className="bg-white  p-4 rounded-lg flex justify-between items-center   bg-gradient-to-r from-gray-900 to-gray-700 shadow-xl">

              <div>
            

              

                <h2 className="font-bold text-lg text-gray-50">{b.lawyerName}</h2>
                <p className="text-gray-400">Specialty: {b.specialty}</p>
                <p className="text-gray-400">User: {b.userName}</p>
                <p className="text-gray-400">Date: {b.date}</p>
              </div>

              <button
                onClick={() => handleDelete(b.id)}
                className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
              >
                Delete
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingHistory;