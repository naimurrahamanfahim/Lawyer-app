import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export const About = () => {

  const useCountUp = (end, duration = 2000) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const increment = end / (duration / 20);

      const timer = setInterval(() => {
        start += increment;

        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 20);

      return () => clearInterval(timer);
    }, [end, duration]);

    return count;
  };

  const cases = useCountUp(120);
  const lawyers = useCountUp(50);
  const years = useCountUp(10);
  const satisfaction = useCountUp(100);

  const data = [
    { year: "2019", cases: 20 },
    { year: "2020", cases: 35 },
    { year: "2021", cases: 55 },
    { year: "2022", cases: 80 },
    { year: "2023", cases: 110 },
    { year: "2024", cases: 120 },
  ];

  // 📊 Pie Chart Data (NEW)
  const pieData = [
    { name: "Won Cases", value: 70 },
    { name: "Pending", value: 20 },
    { name: "Lost", value: 10 },
  ];

  const COLORS = ["#22c55e", "#facc15", "#ef4444"];

  const Card = ({ value, label }) => (
    <div className="group relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center transition duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]">
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl"></div>

      <div className="relative z-10">
        <h2 className="text-4xl font-bold text-white">
          {value}+
        </h2>
        <p className="text-gray-300 mt-2">{label}</p>
      </div>
    </div>
  );

  return (
    <div>

      {/* 💼 About Section */}
     <div className="max-w-6xl mx-auto px-6 py-20">

  <div className="grid md:grid-cols-2 gap-10 items-center bg-gradient-to-br from-gray-900 to-blue-900 p-10 rounded-3xl shadow-2xl">

    {/* 🧠 Text Side */}
    <div className="text-white">

      <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-sm mb-4">
        ⚖️ About Our Law Firm
      </div>

      <h2 className="text-4xl font-bold mb-4 leading-tight">
        বিশ্বস্ত আইনি <br /> বিশেষজ্ঞরা
      </h2>

      <p className="text-gray-300 leading-relaxed mb-4">
        আমরা একটি পেশাদার আইন প্রতিষ্ঠান যারা সততা ও ন্যায়বিচারের সাথে কাজ করি।
      </p>

      <div className="flex gap-4 mt-6">

        <div className="bg-white/10 p-3 rounded-xl text-center">
          <h3 className="text-xl font-bold">120+</h3>
          <p className="text-xs text-gray-300">Cases Won</p>
        </div>

        <div className="bg-white/10 p-3 rounded-xl text-center">
          <h3 className="text-xl font-bold">50+</h3>
          <p className="text-xs text-gray-300">Lawyers</p>
        </div>

        <div className="bg-white/10 p-3 rounded-xl text-center">
          <h3 className="text-xl font-bold">10+</h3>
          <p className="text-xs text-gray-300">Years</p>
        </div>

      </div>

    </div>

    {/* 🖼️ Image Side */}
    <div className="relative">

      <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-xl opacity-40"></div>

      <img
        src="/src/assets/law.jpeg"
        alt="law"
        className="relative rounded-3xl shadow-xl hover:scale-105 transition duration-500"
      />

    </div>

  </div>

</div>

      {/* 📊 Stats */}
      <div className="">

        <div className="max-w-6xl mx-auto py-20 px-6 bg-gradient-to-r from-blue-900 to-gray-900 rounded-3xl shadow-2xl">

          <h2 className="text-3xl font-bold text-center text-white mb-10">
            ⚖️ Our Achievements
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card value={cases} label="Cases Won" />
            <Card value={lawyers} label="Expert Lawyers" />
            <Card value={years} label="Years Experience" />
            <Card value={satisfaction} label="Client Satisfaction" />
          </div>
        </div>
      </div>

      {/* 📈 GRAPH + PIE FLEX SECTION (NEW ADD) */}
      <div className="max-w-6xl mx-auto py-16 px-6">

        <h2 className="text-2xl font-bold text-center mb-10">
          Case Analytics 📊
        </h2>

        <div className="flex flex-col md:flex-row gap-10 items-center">

          {/* 📈 Line Chart */}
          <div className="w-full md:w-1/2">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="cases" stroke="#111" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 🥧 Pie Chart */}
          <div className="w-full md:w-1/2">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* 📄 Description Box */}
        <div className="mt-10 bg-gray-100 p-6 rounded-xl shadow text-center">
          <h3 className="text-xl font-bold mb-2">Case Overview ⚖️</h3>
          <p className="text-gray-600">
            This analytics shows our legal performance including won cases, pending cases,
            and lost cases. It helps clients understand our success rate and transparency.
          </p>
        </div>

      </div>

    </div>
  );
};