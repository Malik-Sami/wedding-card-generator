export default function BoldMinimalist({ data }) {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center text-center px-10 bg-white">
      
      <p className="tracking-widest text-sm mb-6" style={{ color: data.accentColor }}>
        WE ARE GETTING MARRIED
      </p>

      <h1
        className="text-4xl md:text-5xl font-bold mb-4"
        style={{ fontFamily: "Playfair Display" }}
      >
        {data.partner1}
      </h1>

      <p className="text-xl mb-4">&</p>

      <h1
        className="text-4xl md:text-5xl font-bold mb-8"
        style={{ fontFamily: "Playfair Display" }}
      >
        {data.partner2}
      </h1>

      <div className="space-y-2 text-sm tracking-wide">
        <p>{data.date}</p>
        <p>{data.time}</p>
        <p className="mt-4 font-medium">{data.venue}</p>
        <p>{data.address}</p>
      </div>

      <p className="mt-6 text-xs">RSVP: {data.rsvp}</p>
    </div>
  );
}