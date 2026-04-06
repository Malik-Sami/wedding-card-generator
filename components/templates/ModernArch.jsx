export default function ModernArch({ data }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[#f8e8e8] p-6">
      
      <div className="w-full h-full bg-white rounded-t-[50%] flex flex-col justify-center items-center text-center px-6 shadow-lg">
        
        <p className="text-sm mb-4 tracking-wide" style={{ color: data.accentColor }}>
          TOGETHER WITH THEIR FAMILIES
        </p>

        <h1
          className="text-3xl md:text-4xl font-semibold"
          style={{ fontFamily: "Montserrat" }}
        >
          {data.partner1}
        </h1>

        <p className="my-2 text-lg">&</p>

        <h1
          className="text-3xl md:text-4xl font-semibold mb-6"
          style={{ fontFamily: "Montserrat" }}
        >
          {data.partner2}
        </h1>

        <div className="space-y-2 text-sm">
          <p>{data.date}</p>
          <p>{data.time}</p>
        </div>

        <div className="mt-4 text-sm">
          <p className="font-medium">{data.venue}</p>
          <p>{data.address}</p>
        </div>

        <p className="mt-6 text-xs">RSVP: {data.rsvp}</p>
      </div>
    </div>
  );
}