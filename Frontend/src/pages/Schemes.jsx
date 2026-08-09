import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import schemes from "../data/schemes.json";
import SchemeCard from "../components/schemes/SchemeCard";

export default function Schemes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Extract unique categories dynamically from the data
  const allCategories = schemes.flatMap((s) => 
    Array.isArray(s.category) ? s.category : [s.category]
  );
  const categories = ["All", ...new Set(allCategories)];

  // Filter logic
  const filteredSchemes = schemes.filter((scheme) => {
    const matchesSearch = 
      scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      scheme.benefit.toLowerCase().includes(searchTerm.toLowerCase());
      
    let matchesCategory = false;
    if (selectedCategory === "All") {
      matchesCategory = true;
    } else if (Array.isArray(scheme.category)) {
      matchesCategory = scheme.category.includes(selectedCategory);
    } else {
      matchesCategory = scheme.category === selectedCategory;
    }
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto py-12 px-6 flex-grow w-full">
        
        {/* Header & Filters Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">All Government Schemes</h2>
            <p className="text-gray-500 mt-2">Discover and filter schemes tailored for your needs.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            {/* Search Bar */}
            <div className="relative flex-grow sm:w-64 lg:w-80">
              <input
                type="text"
                placeholder="Search schemes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>

            {/* Category Dropdown */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm bg-white cursor-pointer min-w-[160px]"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Grid */}
        {filteredSchemes.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchemes.map((scheme) => (
              <SchemeCard key={scheme.name} scheme={scheme} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200 shadow-sm">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <h3 className="text-xl font-medium text-gray-900">No schemes found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search or category filter.</p>
            <button 
              onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}
              className="mt-6 text-blue-600 font-medium hover:text-blue-800 underline"
            >
              Clear filters
            </button>
          </div>
        )}

      </div>

      <Footer />
    </div>
  );
}