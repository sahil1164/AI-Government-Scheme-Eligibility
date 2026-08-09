import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-white py-24">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h1 className="text-5xl font-bold text-gray-800">
            Find Government Schemes You Are Eligible For 🇮🇳
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Our AI-powered system analyzes your profile and instantly
            recommends schemes tailored for you.
          </p>

          <Link to="/check-eligibility">
            <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
              Check Eligibility Now
            </button>
          </Link>

        </div>

      </section>


      {/* Scheme Categories Section */}
      <section className="bg-gray-50 py-20">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-semibold text-center text-gray-800">
            Browse Schemes by Category
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">

            {[
              { name: "Students", emoji: "🎓", color: "text-blue-600", bg: "bg-blue-50" },
              { name: "Farmers", emoji: "🌾", color: "text-green-600", bg: "bg-green-50" },
              { name: "Women", emoji: "👩", color: "text-pink-600", bg: "bg-pink-50" },
              { name: "Senior Citizens", emoji: "👵", color: "text-purple-600", bg: "bg-purple-50" },
              { name: "Startups", emoji: "🚀", color: "text-orange-600", bg: "bg-orange-50" },
              { name: "Healthcare", emoji: "🏥", color: "text-red-600", bg: "bg-red-50" },
              { name: "Employment", emoji: "💼", color: "text-indigo-600", bg: "bg-indigo-50" },
              { name: "Housing", emoji: "🏠", color: "text-teal-600", bg: "bg-teal-50" },
            ].map((category) => (
              <div
                key={category.name}
                className="bg-white border border-gray-100 shadow-sm rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer transform hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${category.bg} ${category.color}`}>
                  {category.emoji}
                </div>
                <span className="font-semibold text-gray-800">{category.name}</span>
              </div>
            ))}

          </div>

        </div>

      </section>


      {/* How It Works Section */}
      <section className="bg-white py-20">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-semibold text-center text-gray-800">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-10 mt-12">

            <div className="text-center">
              <h3 className="font-semibold text-lg">
                Step 1
              </h3>
              <p className="text-gray-600 mt-2">
                Enter your personal details
              </p>
            </div>

            <div className="text-center">
              <h3 className="font-semibold text-lg">
                Step 2
              </h3>
              <p className="text-gray-600 mt-2">
                AI analyzes your eligibility
              </p>
            </div>

            <div className="text-center">
              <h3 className="font-semibold text-lg">
                Step 3
              </h3>
              <p className="text-gray-600 mt-2">
                Get recommended schemes instantly
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">

        <div className="text-center">

          <h2 className="text-3xl font-semibold">
            Start Checking Your Eligibility Today
          </h2>

          <Link to="/check-eligibility">
            <button className="mt-6 bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition">
              Get Started
            </button>
          </Link>

        </div>

      </section>


      <Footer />
    </>
  );
}