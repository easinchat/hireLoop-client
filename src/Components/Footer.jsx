import Link from "next/link";

const Footer = () => {
  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Job discovery", href: "/jobs" },
        { name: "Work AI", href: "/work-ai" },
        { name: "Companies", href: "/companies" },
        { name: "Salary data", href: "/salary-data" },
      ],
    },
    {
      title: "Navigations",
      links: [
        { name: "Help center", href: "/help-center" },
        { name: "Career library", href: "/career-library" },
        { name: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Brand Guideline", href: "/brand-guideline" },
        { name: "Newsroom", href: "/newsroom" },
      ],
    },
  ];

  const socialLinks = [
    { name: "Facebook", label: "f", href: "https://facebook.com" },
    { name: "Pinterest", label: "P", href: "https://pinterest.com" },
    { name: "LinkedIn", label: "in", href: "https://linkedin.com" },
  ];

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-0.5">
              <span className="text-2xl font-extrabold text-blue-500">
                hire
              </span>
              <span className="text-2xl font-extrabold text-orange-500">
                Loop
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-500">
              The AI-native career platform. Built for people who take their
              work seriously.
            </p>
          </div>

          {/* Footer Link Columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-medium text-violet-400 mb-5">
                {column.title}
              </h3>

              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-5 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-9 h-9 flex items-center justify-center rounded-md bg-[#151515] text-gray-400 font-bold text-sm hover:bg-indigo-600 hover:text-white transition-all duration-200"
              >
                {social.label}
              </Link>
            ))}
          </div>

          {/* Copyright & Legal */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-gray-500">
            <p>Copyright {new Date().getFullYear()} — HireLoop</p>

            <div className="flex items-center gap-2">
              <Link href="/terms" className="hover:text-white transition">
                Terms & Policy
              </Link>

              <span>-</span>

              <Link href="/privacy" className="hover:text-white transition">
                Privacy Guideline
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
