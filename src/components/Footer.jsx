const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-6">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-bold text-orange-500">EatWell</h1>
            <span className="hidden sm:inline border-l border-gray-700 h-4"></span>
            <p className="text-[10px] sm:text-xs">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-4 text-[10px] sm:text-xs font-medium uppercase tracking-wider">
            <a href="#" className="hover:text-orange-400 transition-colors">
              Menu
            </a>
            <a href="#" className="hover:text-orange-400 transition-colors">
              About
            </a>
            <a href="#" className="hover:text-orange-400 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
