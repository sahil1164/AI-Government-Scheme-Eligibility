export default function Stepper({ step }) {
  const steps = [
    "Personal",
    "Income",
    "Location",
    "Category",
  ];

  return (
    <div className="flex justify-center mb-10">

      {steps.map((label, index) => (

        <div
          key={index}
          className={`px-4 py-2 mx-2 rounded-full text-sm font-medium
          ${
            step === index
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-600"
          }`}
        >
          {label}

        </div>

      ))}

    </div>
  );
}