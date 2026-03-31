export default function BotanicalSage({ data }) {
  return (
    <div className="w-full h-full relative overflow-hidden">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e"
        alt="floral"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Soft overlay */}
      <div className="absolute inset-0 bg-[#dfe8e1]/50"></div>

      {/* Floral SVG Top */}
      <div className="absolute top-0 left-0 w-full opacity-100">
        <svg viewBox="0 0 500 150" className="w-full">
          <path
            d="M0,100 C150,0 350,200 500,100"
            fill="none"
            stroke="#6b8f71"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-8">

        <p className="text-xs tracking-[4px] mb-4 text-green-800">
          YOU ARE INVITED
        </p>

        <h1
          className="text-5xl mb-2"
          style={{ fontFamily: "Cormorant Garamond" }}
        >
          {data.partner1}
        </h1>

        <p className="text-xl">&</p>

        <h1
          className="text-5xl mb-6"
          style={{ fontFamily: "Cormorant Garamond" }}
        >
          {data.partner2}
        </h1>

        <div className="w-16 h-[1px] bg-green-700 mb-4"></div>

        <div className="text-sm space-y-2">
          <p>{data.date}</p>
          <p>{data.time}</p>
          <p className="font-medium mt-3">{data.venue}</p>
          <p>{data.address}</p>
        </div>

        <p className="mt-6 text-xs">RSVP: {data.rsvp}</p>
      </div>
    </div>
  );
}