export default function DholkiNight({ data }) {
  return (
    <div className="w-full h-full relative overflow-hidden">

      {/* Import Google Fonts */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Playfair+Display:wght@400;600&family=Roboto:wght@400;500&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
        `}
      </style>

      {/* Background Image */}
      <img
        src="dholkhi.png" // Replace with your Dholki night bg
        alt="Dholki Night"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Soft overlay */}
      <div className="absolute inset-0 bg-[#4B1E2E]/50"></div>

      {/* Decorative Wave SVG Top */}
      <div className="absolute top-0 left-0 w-full opacity-80">
        <svg viewBox="0 0 500 150" className="w-full">
          <path
            d="M0,100 C150,0 350,200 500,100"
            fill="none"
            stroke="#E6D8AD"
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-8 text-[#F2E9E4]">

        {/* Invitation Text */}
        <p className="text-xs tracking-[4px] mb-4" style={{ fontFamily: "'Roboto', sans-serif", letterSpacing: '0.2em' }}>
          YOU ARE INVITED
        </p>

        {/* Partner Names */}
        <h1
          className="text-6xl mb-2"
          style={{ fontFamily: "'Great Vibes', cursive", color: '#FFD700', letterSpacing: '0.05em' }}
        >
          {data.partner1}
        </h1>

        <p className="text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>&</p>

        <h1
          className="text-6xl mb-6"
          style={{ fontFamily: "'Great Vibes', cursive", color: '#FFD700', letterSpacing: '0.05em' }}
        >
          {data.partner2}
        </h1>

        <div className="w-20 h-[1px] bg-[#FFD700] mb-4"></div>

        {/* Event Details */}
        <div className="text-lg space-y-2 font-medium" style={{ fontFamily: "'Roboto', sans-serif" }}>
          <p>{data.date}</p>
          <p>{data.time}</p>
          <p className="font-semibold mt-3">{data.venue}</p>
          <p>{data.address}</p>
        </div>

        <p className="mt-6 text-xs" style={{ fontFamily: "'Roboto', sans-serif" }}>RSVP: {data.rsvp}</p>
      </div>
    </div>
  );
}