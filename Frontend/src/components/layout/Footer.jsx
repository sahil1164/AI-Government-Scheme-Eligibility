export default function Footer() {
  return (
    <footer className="w-full mt-auto bg-gray-100 shadow-inner z-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-8 text-center text-lg font-medium text-gray-700">
        © {new Date().getFullYear()} SmartScheme AI Portal 🇮🇳  
        <span className="hidden sm:inline"> | </span>
        <br className="sm:hidden" />
        Built for citizens to discover eligible government schemes easily
      </div>
    </footer>
  );
}