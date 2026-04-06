export default function Walima({ data }) {
  return (
    <div className="w-full h-full relative overflow-hidden bg-white">

      <img
        src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      <div className="relative z-10 flex flex-col justify-center items-center text-center h-full px-6">

        <h1 className="text-5xl mb-4" style={{ fontFamily: "Playfair Display" }}>
          Walima Reception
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