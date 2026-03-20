export default function LogoMarquee() {
  const logos = [
    <div key="home-services" className="h-16 flex items-center gap-2 px-6 border border-gray-200 rounded-full flex-shrink-0">
      <div className="w-3 h-3 rounded-full bg-black" />
      <span className="font-medium text-xl">Home Services</span>
    </div>,
    <div key="legal" className="h-16 flex items-center gap-2 px-6 border border-gray-200 rounded-full flex-shrink-0">
      <div className="w-3 h-3 rounded-full bg-black" />
      <span className="font-medium text-xl">Legal</span>
    </div>,
    <div key="healthcare" className="h-16 flex items-center gap-2 px-6 border border-gray-200 rounded-full flex-shrink-0">
      <div className="w-3 h-3 rounded-full bg-black" />
      <span className="font-medium text-xl">Healthcare</span>
    </div>,
    <div key="construction" className="h-16 flex items-center gap-2 px-6 border border-gray-200 rounded-full flex-shrink-0">
      <div className="w-3 h-3 rounded-full bg-black" />
      <span className="font-medium text-xl">Construction</span>
    </div>,
    <div key="real-estate" className="h-16 flex items-center gap-2 px-6 border border-gray-200 rounded-full flex-shrink-0">
      <div className="w-3 h-3 rounded-full bg-black" />
      <span className="font-medium text-xl">Real Estate</span>
    </div>,
    <div key="consulting" className="h-16 flex items-center gap-2 px-6 border border-gray-200 rounded-full flex-shrink-0">
      <div className="w-3 h-3 rounded-full bg-black" />
      <span className="font-medium text-xl">Consulting</span>
    </div>,
  ];

  // Duplicate first 3 for seamless loop
  const duplicateLogos = [
    <div key="home-services-dup" className="h-16 flex items-center gap-2 px-6 border border-gray-200 rounded-full flex-shrink-0">
      <div className="w-3 h-3 rounded-full bg-black" />
      <span className="font-medium text-xl">Home Services</span>
    </div>,
    <div key="legal-dup" className="h-16 flex items-center gap-2 px-6 border border-gray-200 rounded-full flex-shrink-0">
      <div className="w-3 h-3 rounded-full bg-black" />
      <span className="font-medium text-xl">Legal</span>
    </div>,
    <div key="healthcare-dup" className="h-16 flex items-center gap-2 px-6 border border-gray-200 rounded-full flex-shrink-0">
      <div className="w-3 h-3 rounded-full bg-black" />
      <span className="font-medium text-xl">Healthcare</span>
    </div>,
  ];

  return (
    <div className="w-full overflow-hidden mb-32 relative">
      <div
        className="flex gap-x-8 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
        style={{
          maskImage: "linear-gradient(90deg, transparent, black 20%, black 70%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 20%, black 70%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee gap-x-8">
          {logos}
          {duplicateLogos}
          {logos}
          {duplicateLogos}
        </div>
      </div>
    </div>
  );
}
