export default function IncomeDetails({ formData, setFormData }) {
  return (
    <div className="space-y-6">
      <input
        type="number"
        placeholder="Annual Income"
        className="input"
        required
        value={formData.income || ""}
        onChange={(e) =>
          setFormData({
            ...formData,
            income: e.target.value,
          })
        }
      />

      <select
        className="input"
        required
        value={formData.bplStatus || ""}
        onChange={(e) =>
          setFormData({
            ...formData,
            bplStatus: e.target.value,
          })
        }
      >
        <option value="">Select Poverty Line Status</option>
        <option value="Below Poverty Line (BPL)">Below Poverty Line (BPL)</option>
        <option value="Above Poverty Line (APL)">Above Poverty Line (APL)</option>
      </select>
    </div>
  );
}