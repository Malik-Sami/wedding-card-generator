export default function RomanticVellum({ data }) {
  return (
    <div className="w-full h-full relative overflow-hidden">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1519741497674-611481863552"
        alt="wedding"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Glass Card */}
      <div className="relative z-10 flex items-center justify-center h-full p-6">
        <div className="w-full h-full backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl flex flex-col justify-center items-center text-center px-6">

          <p className="text-xs tracking-[4px] mb-4 text-yellow-300">
            CELEBRATE LOVE
          </p>

          <h1
            className="text-5xl text-yellow-200 mb-2"
            style={{ fontFamily: "Playfair Display" }}
          >
            {data.partner1}
          </h1>

          <p className="text-lg text-yellow-300">&</p>

          <h1
            className="text-5xl text-yellow-200 mb-6"
            style={{ fontFamily: "Playfair Display" }}
          >
            {data.partner2}
          </h1>

          {/* Decorative Divider */}
          <div className="w-20 h-[1px] bg-yellow-400 mb-4"></div>

          <div className="text-sm text-yellow-100 space-y-2">
            <p>{data.date}</p>
            <p>{data.time}</p>
            <p className="mt-3 font-medium">{data.venue}</p>
            <p>{data.address}</p>
          </div>

          <p className="mt-6 text-xs text-yellow-200">
            RSVP: {data.rsvp}
          </p>
        </div>
      </div>
    </div>
  );
}