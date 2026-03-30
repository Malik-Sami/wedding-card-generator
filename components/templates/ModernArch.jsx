import ModernArch from "@/components/templates/ModernArch";

export default function Page() {
  const data = {
    partner1: "Ali",
    partner2: "Ayesha",
    date: "12 May 2026",
    time: "7:00 PM",
    venue: "Pearl Continental",
    address: "Lahore",
    rsvp: "0300-1234567",
    background: "/mehndi-bg.jpg"
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100">
      <ModernArch data={data} />
    </div>
  );
}