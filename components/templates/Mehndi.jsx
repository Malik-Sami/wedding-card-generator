export default function Mehndi({ data }) {
  return (
    <div className="w-full h-full relative overflow-hidden">

      {/* Background */}
      <img
        src="https://images.unsplash.com/photo-1595475038665-8b0cba1c3a0d"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />

      <div className="absolute inset-0 bg-yellow-400/60"></div>

      {/* Decorative circles */}
      <div className="absolute top-5 left-5 w-16 h-16 border-4 border-white rounded-full"></div>
      <div className="absolute bottom-5 right-5 w-20 h-20 border-4 border-white rounded-full"></div>

      <div className="relative z-10 flex flex-col justify-center items-center text-center h-full px-6 text-white">

        <h1 className="text-5xl mb-4" style={{ fontFamily: "Playfair Display" }}>
          Mehndi Night
        </h1>

        <h2 className="text-3xl">{data.partner1} & {data.partner2}</h2>

        <div className="mt-6 text-sm">
          <p>{data.date}</p>
          <p>{data.time}</p>
          <p className="mt-2">{data.venue}</p>
        </div>
      </div>
    </div>
  );
}