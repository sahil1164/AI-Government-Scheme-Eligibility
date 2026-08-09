export default function PersonalInfo({ formData, setFormData }) {
  return (
    <div className="space-y-6">

      <input
        type="number"
        placeholder="Age"
        className="input"
        required
        value={formData.age || ""}
        onChange={(e) =>
          setFormData({ ...formData, age: e.target.value })
        }
      />

      <select
        className="input"
        required
        value={formData.gender || ""}
        onChange={(e) =>
          setFormData({ ...formData, gender: e.target.value })
        }
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      <select
        className="input"
        required
        value={formData.occupation || ""}
        onChange={(e) =>
          setFormData({ ...formData, occupation: e.target.value })
        }
      >
        <option value="">Select Occupation</option>
        <option value="Student">Student</option>
        <option value="Farmer">Farmer</option>
        <option value="Government Employee">Government Employee</option>
        <option value="Private Employee">Private Employee</option>
        <option value="Self-employed">Self-employed</option>
        <option value="Unemployed">Unemployed</option>
      </select>

      <select
        className="input"
        required
        value={formData.education || ""}
        onChange={(e) =>
          setFormData({ ...formData, education: e.target.value })
        }
      >
        <option value="">Select Education Level</option>
        <option value="10th">10th Pass</option>
        <option value="12th">12th Pass</option>
        <option value="Diploma">Diploma</option>
        <option value="Graduate">Graduate</option>
        <option value="Postgraduate">Postgraduate</option>
      </select>

    </div>
  );
}