"use client";

import { useState } from "react";
import EditorSidebar from "@/components/EditorSidebar";
import PreviewCanvas from "@/components/PreviewCanvas";

export default function Home() {
  const [formData, setFormData] = useState({
    partner1: "Ayesha",
    partner2: "Ali",
    date: "12 December 2026",
    time: "7:00 PM",
    venue: "Pearl Continental",
    address: "Lahore, Pakistan",
    rsvp: "+92 300 1234567",
    accentColor: "#000000",
    template: "minimalist",
  });

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <EditorSidebar formData={formData} setFormData={setFormData} />

      {/* Preview */}
      <PreviewCanvas formData={formData} />
    </div>
  );
}