import { Link } from "react-router-dom";

export default function SchemeCard({ scheme }) {
  const getBadgeColor = (status) => {
    switch (status) {
      case "Eligible":
        return "bg-green-100 text-green-700";
      case "Partially Eligible":
        return "bg-yellow-100 text-yellow-700";
      case "Not Eligible":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="border rounded-lg shadow p-6 bg-white flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{scheme.name}</h3>
        {scheme.eligible && (
          <span
            className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-2 ${getBadgeColor(scheme.eligible)}`}
          >
            {scheme.eligible}
          </span>
        )}
      </div>
      
      <p className="text-gray-600 flex-grow text-sm">{scheme.benefit}</p>

      <div className="mt-6 flex gap-3">
        <Link
          to={`/schemes/${encodeURIComponent(scheme.name)}`}
          className="flex-1 text-center bg-gray-50 text-gray-700 border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
        >
          View Details
        </Link>
        <a 
          href={scheme.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors text-center inline-block"
        >
          Apply Now
        </a>
      </div>
    </div>
  );
}