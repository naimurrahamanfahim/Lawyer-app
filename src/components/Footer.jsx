import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white ">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        
        {/* Logo / About */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Lawyer App</h2>
          <p className="text-gray-400">
            সহজে আইনজীবী খুঁজুন, অ্যাপয়েন্টমেন্ট বুক করুন এবং আপনার সমস্যা সমাধান করুন।
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/lawyers">Lawyers</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact</h3>
          <p className="text-gray-400">Email: support@lawyerapp.com</p>
          <p className="text-gray-400">Phone: +880 1234-567890</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-500">
        © {new Date().getFullYear()} Lawyer App. All rights reserved.
      </div>
    </footer>
  );
};