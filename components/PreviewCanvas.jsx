"use client";

import { useRef } from "react";
import { templates } from "@/lib/templates";
import * as htmlToImage from "html-to-image";

export default function PreviewCanvas({ formData }) {
  const TemplateComponent = templates[formData.template];
  const cardRef = useRef();

  const handleDownload = async () => {
    if (!cardRef.current) return;

    const dataUrl = await htmlToImage.toPng(cardRef.current, {
      pixelRatio: 3, // high resolution
    });

    const link = document.createElement("a");
    link.download = "wedding-invitation.png";
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gray-200">
      
      {/* Card */}
      <div
        ref={cardRef}
        className="w-full max-w-md aspect-[5/7] bg-white shadow-xl"
      >
        <TemplateComponent data={formData} />
      </div>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        className="mt-6 px-6 py-3 bg-black text-white rounded-lg hover:opacity-80 transition"
      >
        Download Invitation
      </button>
    </div>
  );
}