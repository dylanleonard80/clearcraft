export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFDFD]/90 backdrop-blur-md border-b border-[#E2E6EE] h-20 transition-all duration-300">
      <div className="max-w-5xl mx-auto px-6 h-full grid grid-cols-3 items-center">
        <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity justify-self-start">
          <img src="/logo.png" alt="ClearCraft" className="h-16 w-auto" />
        </a>
        <div className="hidden md:flex gap-8 text-[12px] font-normal tracking-wide justify-self-center">
          <a href="/" className="text-[#455D8A] hover:text-[#294270] transition-colors">Home</a>
          <a href="/services" className="text-[#455D8A] hover:text-[#294270] transition-colors">Services</a>
          <a href="/pricing" className="text-[#455D8A] hover:text-[#294270] transition-colors">Pricing</a>
          <a href="#" className="text-[#455D8A] hover:text-[#294270] transition-colors">About</a>
        </div>
        <a href="#" className="bg-[#294270] text-white px-4 py-1.5 rounded-full text-[11px] font-medium hover:bg-[#1E396A] transition-colors justify-self-end">
          Book Free Consultation
        </a>
      </div>
    </nav>
  );
}
