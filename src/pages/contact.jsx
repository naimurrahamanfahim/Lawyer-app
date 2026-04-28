import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    alert("✅ Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen  flex items-center justify-center px-4">
      
      <div className="bg-white/10 backdrop-blur-md bg-gradient-to-r from-blue-900 to-gray-900 shadow-lg rounded-xl w-full max-w-2xl p-8">

        {/* Title */}
        <h1 className="text-3xl text-white font-bold text-center mb-2">
          📩 Contact Us
        </h1>

        <p className="text-gray-300 text-center mb-6">
          আমরা আপনার যেকোনো প্রশ্নের উত্তর দিতে প্রস্তুত ⚖️
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            className="w-full text-white border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            className="w-full  text-white border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <textarea
            placeholder="Your Message"
            value={form.message}
            rows="5"
            className="w-full text-white border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message 🚀
          </button>

        </form>

        {/* Extra Info */}
        <div className="mt-6 text-center text-gray-300 text-sm">
          📧 support@lawyerapp.com | 📞 +880 1234-567890
        </div>

      </div>
    </div>
  );
};

export default Contact;