export default function Barat({ data }) {
  return (
    <div className="w-full h-full relative overflow-hidden">

      {/* Background */}
      <img
        src="mehndi-bg.jpg" // Replace with your actual image path
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-8">

        <h1 className="text-5xl mb-4">Barat Ceremony</h1>

        <h2 className="text-3xl">{data.partner1} & {data.partner2}</h2>

        <div className="w-20 h-2px bg-yellow-400 my-4"></div>

        <div className="text-sm">
          <p>{data.date}</p>
          <p>{data.time}</p>
          <p className="mt-2">{data.venue}</p>
        </div>
      </div>
    </div>
  );
}