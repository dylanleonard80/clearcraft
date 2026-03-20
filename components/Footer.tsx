export default function Footer() {
  return (
    <div className="md:px-6 mt-20 pr-4 pl-4">
      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-12 md:gap-8 gap-y-10 border-b border-gray-200 pb-12">
        {/* Column 1: Brand */}
        <div className="col-span-2 md:col-span-4">
          <a href="#" className="font-display font-bold text-xl inline-block mb-4">
            ClearCraft
          </a>
          <p className="text-[#86868b] text-sm leading-relaxed mb-6 max-w-xs">
            A digital strategy firm that builds clean, modern websites and intelligent business systems for growing companies.
          </p>
          {/* Social icons */}
          <div className="flex gap-3">
            {/* Twitter / X */}
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-[#1E396A] hover:bg-black hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.32 3.91A12.16 12.16 0 013.16 4.86a4.28 4.28 0 001.32 5.71 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.19 4.27 4.27 0 01-1.93.07 4.29 4.29 0 004 2.98A8.59 8.59 0 012 19.54a12.13 12.13 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0024 6.56a8.49 8.49 0 01-2.54.7z" />
              </svg>
            </a>
            {/* Instagram */}
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-[#1E396A] hover:bg-black hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-[#1E396A] hover:bg-black hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect width="4" height="12" x="2" y="9"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Sitemap */}
        <div className="col-span-1 md:col-span-2 md:col-start-6">
          <h4 className="font-semibold text-sm mb-4">Sitemap</h4>
          <ul className="space-y-3 text-sm text-[#86868b]">
            <li>
              <a href="#" className="hover:text-[#1E396A] transition-colors">Selected Work</a>
            </li>
            <li>
              <a href="/services" className="hover:text-[#1E396A] transition-colors">Services</a>
            </li>
            <li>
              <a href="/pricing" className="hover:text-[#1E396A] transition-colors">Pricing Structure</a>
            </li>
          </ul>
        </div>

        {/* Column 3: Company */}
        <div className="col-span-1 md:col-span-2">
          <h4 className="font-semibold text-sm mb-4">Company</h4>
          <ul className="space-y-3 text-sm text-[#86868b]">
            <li>
              <a href="#" className="hover:text-[#1E396A] transition-colors">About Us</a>
            </li>
            <li>
              <a href="#" className="hover:text-[#1E396A] transition-colors">Careers</a>
            </li>
            <li>
              <a href="#" className="hover:text-[#1E396A] transition-colors">Legal &amp; Privacy</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Stay updated */}
        <div className="col-span-2 md:col-span-3">
          <h4 className="font-semibold text-sm mb-4">Stay updated</h4>
          <div className="flex mb-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-2.5 text-sm bg-gray-100 rounded-l-full border border-gray-200 border-r-0 outline-none focus:border-[#294270] transition-colors"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-[#1E396A] text-white rounded-r-full hover:bg-black transition-colors"
              aria-label="Subscribe"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
          <p className="text-xs text-[#86868b]">
            Join our list for digital strategy insights and updates.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
        <p className="text-sm text-[#86868b]">
          &copy; {new Date().getFullYear()} ClearCraft Studios. All rights reserved.
        </p>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-xs text-green-700">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          All systems operational
        </div>
      </div>
    </div>
  );
}
