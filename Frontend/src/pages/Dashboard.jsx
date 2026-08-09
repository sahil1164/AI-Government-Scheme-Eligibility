import { useLocation, Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import SchemeCard from "../components/schemes/SchemeCard";

import schemes from "../data/schemes.json";

export default function Dashboard() {
  const location = useLocation();
  const apiData = location.state?.apiData || null;
  const score = apiData ? apiData.score : 78;

  // Use passed data or fallback to mock data
  const profileData = location.state?.profileData || {
    age: "24",
    income: "250000",
    state: "Karnataka",
    category: "OBC",
    gender: "Female",
    education: "Graduate"
  };

  // Filter schemes into sections using API data or fallback
  const eligibleSchemes = apiData ? apiData.eligible : schemes.filter((s) => s.eligible === "Eligible");
  const partialSchemes = apiData ? apiData.partial : schemes.filter((s) => s.eligible === "Partially Eligible");
  const notEligibleSchemes = apiData ? apiData.notEligible : schemes.filter((s) => s.eligible === "Not Eligible");

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto py-8 px-6 flex-grow w-full">
        {!apiData ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center max-w-2xl mx-auto my-12">
            <svg className="w-20 h-20 text-blue-500 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            </svg>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Discover Your Eligibility</h2>
            <p className="text-gray-500 mb-8 text-lg">
              Our AI engine analyzes your demographic and financial profile to find the best government schemes for you. Run the checker to get your match score.
            </p>
            <Link 
              to="/check-eligibility"
              className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition shadow-sm"
            >
              Check My Eligibility
            </Link>
          </div>
        ) : (
          <>
            {/* Recommendation Banner */}
            <div className="bg-blue-600 rounded-xl p-4 mb-8 text-white shadow-md flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <h2 className="font-bold text-lg">AI Analysis Complete</h2>
                  <p className="text-blue-100 text-sm">Based on your profile, you strongly qualify for {eligibleSchemes.length} schemes.</p>
                </div>
              </div>
              <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-50 transition">
                View Matches ↓
              </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-14">
              
              {/* Profile Summary Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col h-full">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                  Profile Overview
                </h3>
                <div className="space-y-4 flex-grow">
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500 text-sm">Age</span>
                    <span className="font-semibold text-gray-800">{profileData.age} years</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500 text-sm">Income</span>
                    <span className="font-semibold text-gray-800">₹{Number(profileData.income).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500 text-sm">State</span>
                    <span className="font-semibold text-gray-800">{profileData.state}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500 text-sm">Category</span>
                    <span className="font-semibold text-gray-800">{profileData.category}</span>
                  </div>
                  <div className="flex justify-between pb-2">
                    <span className="text-gray-500 text-sm">Education</span>
                    <span className="font-semibold text-gray-800">{profileData.education || "N/A"}</span>
                  </div>
                </div>
                <button className="w-full mt-4 bg-gray-50 text-gray-600 border border-gray-200 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
                  Edit Profile
                </button>
              </div>

              {/* Score Component (AI Engine Style) */}
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 overflow-hidden relative flex flex-col justify-center">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
                
                <h2 className="text-2xl font-bold text-gray-900 mb-8 relative z-10">AI Eligibility Match</h2>
                
                <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                  {/* Circular Score Indicator */}
                  <div className="relative w-36 h-36 flex-shrink-0 flex items-center justify-center rounded-full bg-white shadow-inner border-[10px] border-green-500">
                    <div className="text-center">
                      <span className="text-4xl font-extrabold text-green-600 tracking-tight">{score}%</span>
                    </div>
                  </div>
                  
                  {/* Progress Bar & Details */}
                  <div className="flex-grow w-full">
                    <div className="flex flex-wrap justify-between items-end mb-3 gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">Excellent Match</h3>
                        <p className="text-gray-500 text-sm mt-1">Based on your demographic and financial profile</p>
                      </div>
                      <span className="bg-green-100 text-green-800 text-sm font-bold px-4 py-1.5 rounded-full border border-green-200">
                        Highly Eligible
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-100 rounded-full h-4 shadow-inner mt-4">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full transition-all duration-1000 ease-out relative" 
                        style={{ width: `${score}%` }}
                      >
                        <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/20 blur-sm rounded-full"></div>
                      </div>
                    </div>
                    <p className="text-right text-xs font-medium text-gray-400 mt-2 uppercase tracking-wider">AI Confidence Score</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Separated Scheme Sections */}
            <div className="space-y-16 mt-8">
              
              {/* Eligible Section */}
              {eligibleSchemes.length > 0 && (
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-2 h-8 bg-green-500 rounded-sm"></div>
                    <h3 className="text-2xl font-bold text-gray-900">Eligible Schemes</h3>
                    <span className="bg-green-100 text-green-800 font-semibold px-3 py-1 rounded-full text-sm ml-2">
                      {eligibleSchemes.length}
                    </span>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {eligibleSchemes.map((scheme) => (
                      <SchemeCard key={scheme.name} scheme={scheme} />
                    ))}
                  </div>
                </section>
              )}

              {/* Partially Eligible Section */}
              {partialSchemes.length > 0 && (
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-2 h-8 bg-yellow-400 rounded-sm"></div>
                    <h3 className="text-2xl font-bold text-gray-900">Partially Eligible</h3>
                    <span className="bg-yellow-100 text-yellow-800 font-semibold px-3 py-1 rounded-full text-sm ml-2">
                      {partialSchemes.length}
                    </span>
                    <p className="text-gray-500 text-sm ml-auto hidden sm:block">Requires additional documentation</p>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {partialSchemes.map((scheme) => (
                      <SchemeCard key={scheme.name} scheme={scheme} />
                    ))}
                  </div>
                </section>
              )}

              {/* Not Eligible Section */}
              {notEligibleSchemes.length > 0 && (
                <section className="opacity-80 grayscale-[20%]">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-2 h-8 bg-red-400 rounded-sm"></div>
                    <h3 className="text-2xl font-bold text-gray-900">Not Eligible</h3>
                    <span className="bg-red-100 text-red-800 font-semibold px-3 py-1 rounded-full text-sm ml-2">
                      {notEligibleSchemes.length}
                    </span>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {notEligibleSchemes.map((scheme) => (
                      <SchemeCard key={scheme.name} scheme={scheme} />
                    ))}
                  </div>
                </section>
              )}

            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}