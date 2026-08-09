import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Stepper from "../components/common/Stepper";

import PersonalInfo from "../components/eligibility/PersonalInfo";
import IncomeDetails from "../components/eligibility/IncomeDetails";
import LocationDetails from "../components/eligibility/LocationDetails";
import CategoryDetails from "../components/eligibility/CategoryDetails";

import axios from "axios";

export default function EligibilityChecker() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleNext = async (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setLoading(true);
      console.log("Form Submitted for AI Analysis:", formData);
      
      try {
        const response = await axios.post("http://localhost:5001/api/check-eligibility", formData);
        console.log("AI Analysis Complete:", response.data);
        
        // Redirect to the dashboard and pass the collected profile data and API response
        navigate("/dashboard", { state: { profileData: formData, apiData: response.data } });
      } catch (error) {
        console.error("Error checking eligibility:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  const prevStep = () => setStep(step - 1);

  const renderStep = () => {
    switch (step) {
      case 0:
        return <PersonalInfo formData={formData} setFormData={setFormData} />;
      case 1:
        return <IncomeDetails formData={formData} setFormData={setFormData} />;
      case 2:
        return <LocationDetails formData={formData} setFormData={setFormData} />;
      case 3:
        return <CategoryDetails formData={formData} setFormData={setFormData} />;
      default:
        return null;
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-2xl mx-auto py-20 px-6 flex-grow">
        <Stepper step={step} />

        <form onSubmit={handleNext}>
          {renderStep()}

          <div className="flex justify-between mt-10">
            {step > 0 ? (
              <button
                type="button"
                onClick={prevStep}
                disabled={loading}
                className="bg-gray-300 px-6 py-2 rounded disabled:opacity-50"
              >
                Back
              </button>
            ) : (
              <div></div>
            )}

            {step < 3 ? (
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="bg-green-600 text-white px-6 py-2 rounded flex items-center justify-center min-w-[200px] disabled:opacity-75 disabled:cursor-not-allowed transition-all"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Checking eligibility...
                  </>
                ) : (
                  "Check My Eligibility"
                )}
              </button>
            )}
          </div>
        </form>
      </div>

      <Footer />
    </>
  );
}
