"use client";

export default function EditorSidebar({ formData, setFormData }) {
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full md:w-1/3 lg:w-1/4 bg-white p-6 shadow-lg space-y-4 overflow-y-auto">
      <h2 className="text-xl font-semibold">Edit Invitation</h2>

      {[
        { label: "Partner 1", name: "partner1" },
        { label: "Partner 2", name: "partner2" },
        { label: "Date", name: "date" },
        { label: "Time", name: "time" },
        { label: "Venue", name: "venue" },
        { label: "Address", name: "address" },
        { label: "RSVP", name: "rsvp" },
      ].map((field) => (
        <input
          key={field.name}
          name={field.name}
          value={formData[field.name]}
          onChange={handleChange}
          placeholder={field.label}
          className="w-full border p-2 rounded"
        />
      ))}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
            setFormData({
                ...formData,
                image: URL.createObjectURL(file),
            });
            }
        }}
        />

      {/* Color Picker */}
      <div>
        <label className="block text-sm mb-1">Accent Color</label>
        <input
          type="color"
          name="accentColor"
          value={formData.accentColor}
          onChange={handleChange}
          className="w-full h-10"
        />
      </div>

      {/* Template Selector */}
      <select
        name="template"
        value={formData.template}
        onChange={handleChange}
        className="w-full border p-2 rounded"
      >
        <option value="minimalist">Bold Minimalist</option>
        <option value="arch">Modern Arch</option>
        <option value="botanical">Botanical Sage</option>
        <option value="vellum">Romantic Vellum</option>
      </select>
    </div>
  );
}