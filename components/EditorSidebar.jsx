"use client";

import Link from "next/link";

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

      <button
        type="button"
        className="px-4 py-2 bg-black text-white rounded hover:bg-purple-800 transition"
        onClick={() => document.getElementById('fileInput').click()}
      >
        Upload your own image
      </button>

      <input
        id="fileInput"
        type="file"
        accept="image/*"
        className="hidden"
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
        <option value="barat">Barat</option>
        <option value="mehndi">Dholki</option>
        <option value="walima">Walima</option>
      </select>

      <Link href="/designs">
        <button style={{ padding: "0.25rem 1rem", fontSize: "0.875rem", borderRadius: 6, border: "1px solid #d1d5db", background: "#f3f4f6", color: "#374151", cursor: "pointer", width: "100%" }}>
          Preview All Designs
        </button>
      </Link>
    </div>
  );
}