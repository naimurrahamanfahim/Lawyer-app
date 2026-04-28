import { useState, useEffect } from "react";
import { saveBooking } from "../../utils/bookingStorage";

const BookingModal = ({ lawyer, onClose }) => {
  const [form, setForm] = useState({ name: "", date: "" });
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  const handleClose = () => {
    setShow(false);
    setTimeout(() => onClose(), 200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.date) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    const newBooking = {
      id: Date.now(),
      lawyerName: lawyer.name,
      specialty: lawyer.specialty,
       image: lawyer.image,
      userName: form.name,
      date: form.date,
    };

    const result = saveBooking(newBooking);

    if (!result) {
      alert("⚠️ Already booked!");
      return;
    }

    alert("✅ Booking Successful!");
    handleClose();
  };

  // 📅 next 7 days
  const generateDates = () => {
    const dates = [];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      dates.push(d.toISOString().split("T")[0]);
    }

    return dates;
  };

  const dates = generateDates();

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300
      ${show ? "opacity-100" : "opacity-0"}`}
    >

      {/* 🌫️ Blur Background */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-md"
        onClick={handleClose}
      ></div>

      {/* 📦 Modal Box */}
      <div
        className={`relative bg-white w-[420px] rounded-xl shadow-2xl overflow-hidden transform transition-all duration-300
        ${show ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
      >

        {/* 👨‍⚖️ Lawyer Header */}
        <div className="text-center p-4 border-b">

          <img
            src={lawyer.image}
            alt={lawyer.name}
            className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-gray-200 shadow-md mb-3 hover:scale-105 transition"
          />

          <h2 className="text-xl font-bold">{lawyer.name}</h2>
          <p className="text-gray-600">{lawyer.specialty}</p>
        </div>

        {/* 📝 Form */}
        <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-3">

          {/* Name */}
          <input
            type="text"
            placeholder="Your Name"
            className="border p-2 rounded"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          {/* 📅 Calendar */}
          <div>
            <p className="text-sm font-semibold mb-2">Select Date</p>

            <div className="grid grid-cols-3 gap-2">
              {dates.map((date, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setForm({ ...form, date })}
                  className={`p-2 text-xs rounded border transition
                    ${
                      form.date === date
                        ? "bg-black text-white"
                        : "hover:bg-gray-100"
                    }`}
                >
                  {date}
                </button>
              ))}
            </div>
          </div>

          {/* Selected */}
          {form.date && (
            <p className="text-green-600 text-sm">
              Selected: {form.date}
            </p>
          )}

          {/* Submit */}
          <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
            Confirm Booking
          </button>

        </form>

        {/* ❌ Close */}
        <button
          onClick={handleClose}
          className="w-full py-2  text-red-500 hover:bg-gray-100"
        >
          Close
        </button>

      </div>
    </div>
  );
};

export default BookingModal;