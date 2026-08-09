export default function CategoryDetails({ formData, setFormData }) {
  return (
    <div className="space-y-6">

      <select
        className="input"
        required
        value={formData.category || ""}
        onChange={(e) =>
          setFormData({
            ...formData,
            category: e.target.value,
          })
        }
      >
        <option value="">Select Category</option>
        <option value="General">General</option>
        <option value="OBC">OBC</option>
        <option value="SC">SC</option>
        <option value="ST">ST</option>
      </select>

      <select
        className="input"
        required
        value={formData.disability || ""}
        onChange={(e) =>
          setFormData({
            ...formData,
            disability: e.target.value,
          })
        }
      >
        <option value="">Disability Status</option>
        <option value="No">No</option>
        <option value="Yes">Yes</option>
      </select>

      <select
        className="input"
        required
        value={formData.student || ""}
        onChange={(e) =>
          setFormData({
            ...formData,
            student: e.target.value,
          })
        }
      >
        <option value="">Student Status</option>
        <option value="No">No</option>
        <option value="Yes">Yes</option>
      </select>

    </div>
  );
}