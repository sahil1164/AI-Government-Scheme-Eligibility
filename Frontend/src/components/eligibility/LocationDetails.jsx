const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    // Union Territories
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry"
];

export default function LocationDetails({ formData, setFormData }) {
    return (
        <div className="space-y-6">
            <select
                className="input"
                required
                value={formData.state || ""}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        state: e.target.value,
                    })
                }
            >
                <option value="">Select State</option>
                {states.map((state) => (
                    <option key={state} value={state}>
                        {state}
                    </option>
                ))}
            </select>



            <select
                className="input"
                required
                value={formData.regionType || ""}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        regionType: e.target.value,
                    })
                }
            >
                <option value="">Select Region Type</option>
                <option value="Rural">Rural</option>
                <option value="Urban">Urban</option>
            </select>
        </div>
    );
}