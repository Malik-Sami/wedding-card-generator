"use client";

import { useState } from "react";
import Mehndi from "@/templates/mehndi";
import Barat from "@/templates/barat";
import Walima from "@/templates/walima";

export default function Page() {

  const [selected, setSelected] = useState("mehndi");

  const data = {
    partner1: "Ali",
    partner2: "Ayesha",
    date: "12 May 2026",
    time: "7:00 PM",
    venue: "Pearl Continental",
    address: "Lahore",
    rsvp: "0300-1234567"
  };

  const renderTemplate = () => {
    switch (selected) {
      case "mehndi":
        return <Mehndi data={data} />;
      case "barat":
        return <Barat data={data} />;
      case "walima":
        return <Walima data={data} />;
      default:
        return <Mehndi data={data} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-100 p-6">

      {/* BUTTONS */}
      <div className="flex gap-4">
        <button onClick={() => setSelected("mehndi")} className="px-4 py-2 bg-yellow-500 text-white rounded">
          Mehndi
        </button>

        <button onClick={() => setSelected("barat")} className="px-4 py-2 bg-red-500 text-white rounded">
          Barat
        </button>

        <button onClick={() => setSelected("walima")} className="px-4 py-2 bg-blue-500 text-white rounded">
          Walima
        </button>
      </div>

      {/* TEMPLATE RENDER */}
      {renderTemplate()}

    </div>
  );
}