import logo from '../logo.jpg';
import { Link } from 'react-router-dom';

function Footer() {
  return ( 
    <footer className="bg-slate-50 text-slate-600 py-12 border-t border-slate-200 w-full overflow-hidden">
      {/* Container: Grid is safer than flex-row for 5 columns on a 13-inch screen */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 items-start">
        
        {/* 1. App Info (Standard: Slightly larger branding) */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left col-span-1 md:col-span-1">
          <img src={logo} alt="Brand Logo" className="w-10 mb-3 rounded shadow-sm" />
          <h2 className="text-lg font-bold text-slate-900 mb-2">MyApp</h2>
          <p className="text-xs leading-relaxed text-slate-500">
            Capturing moments from around the world. Explore beautiful
            photography from nature, cities, and everyday life.
          </p>
        </div>

        {/* 2. Quick Links (Unified Heading & List) */}
        <div className="flex flex-col gap-4">
          <h3 className="text-slate-900 font-bold uppercase tracking-wider text-xs">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/gallery" className="hover:text-blue-600 transition-colors duration-200 no-underline">Gallery</Link></li>
            <li><Link to="/about" className="hover:text-blue-600 transition-colors duration-200 no-underline">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-blue-600 transition-colors duration-200 no-underline">Contact Us</Link></li>
          </ul>
        </div>

        {/* 3. Legal (Unified Heading & List) */}
        <div className="flex flex-col gap-4">
          <h3 className="text-slate-900 font-bold uppercase tracking-wider text-xs">Legal</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/privacy" className="hover:text-blue-600 transition-colors duration-200 no-underline">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-blue-600 transition-colors duration-200 no-underline">Terms of Service</Link></li>
            <li><Link to="/cookies" className="hover:text-blue-600 transition-colors duration-200 no-underline">Cookie Policy</Link></li>
          </ul>
        </div>

        {/* 4. Contact (Unified Heading & List) */}
        <div className="flex flex-col gap-4">
          <h3 className="text-slate-900 font-bold uppercase tracking-wider text-xs">Get in Touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="text-slate-500 cursor-default">New York, NY 10012</li>
            <li><a href="mailto:support@myapp.com" className="hover:text-blue-600 transition-colors duration-200 no-underline">support@myapp.com</a></li>
          </ul>
        </div>

        {/* 5. Socials (Unified Heading & List) */}
        <div className="flex flex-col gap-4">
          <h3 className="text-slate-900 font-bold uppercase tracking-wider text-xs">Follow Us</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors duration-200 no-underline">Facebook</a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors duration-200 no-underline">Twitter</a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-600 transition-colors duration-200 no-underline">Instagram</a></li>
          </ul>
        </div>

      </div>

      {/* Copyright Line */}
      <div className="mt-12 pt-8 border-t border-slate-200 text-center text-[10px] uppercase tracking-widest text-slate-400">
        <p>© 2026 My App. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;