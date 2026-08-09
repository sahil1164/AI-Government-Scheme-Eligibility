import { useParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import schemes from "../data/schemes.json";

export default function SchemeDetails() {

  const { id } = useParams();

  const scheme = schemes.find(
    (item) => encodeURIComponent(item.name) === id
  );

  if (!scheme) {
    return <div>Scheme not found</div>;
  }

  return (

    <>
      <Navbar />

      <div className="max-w-4xl mx-auto py-16 px-6">

        <h2 className="text-3xl font-bold">
          {scheme.name}
        </h2>

        <p className="mt-4 text-gray-600">
          {scheme.benefit}
        </p>

        <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded">
          Apply on Official Website
        </button>

      </div>

      <Footer />

    </>
  );

}