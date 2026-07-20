import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-apple-bgAlt border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="flex flex-col">
            <Link to="/" className="flex items-center mb-4">
              <img
                src="/Asset_2.png"
                alt="Wantrix Logo"
                className="h-20 w-auto"
                loading="lazy"
              />
            </Link>
            <p className="text-apple-secondary leading-relaxed">
              Marketing that helps brands grow. Simple as that.
            </p>
          </div>

          <div className="flex flex-col">
            <h3 className="font-heading font-bold text-lg mb-6 text-apple-text">Services</h3>
            <ul className="space-y-3 flex-1">
              <li>
                <Link to="/services" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Website Development
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Branding & Design
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Social Media
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Performance Marketing
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <h3 className="font-heading font-bold text-lg mb-6 text-apple-text">Company</h3>
            <ul className="space-y-3 flex-1">
              <li>
                <Link to="/about" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/results" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <h3 className="font-heading font-bold text-lg mb-6 text-apple-text">Legal</h3>
            <ul className="space-y-3 flex-1">
              <li>
                <Link to="/privacy" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="text-apple-secondary hover:text-apple-blue transition-colors inline-block">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-apple-secondary text-sm">
            © {currentYear} Wantrix Consultancy. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link to="/privacy" className="text-apple-secondary hover:text-apple-blue transition-colors">
              Privacy Policy
            </Link>
            <span className="text-gray-400">|</span>
            <Link to="/terms" className="text-apple-secondary hover:text-apple-blue transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
