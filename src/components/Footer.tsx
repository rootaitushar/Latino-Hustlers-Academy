import lhaLogo from '@/assets/lha-logo.png';

const Footer = () => {
  return (
    <footer className="bg-primary-darker border-t border-white/10 py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <img
            src={lhaLogo}
            alt="Latino Hustlers Academy"
            className="w-[168px] mb-6"
          />

          {/* Copyright */}
          <p className="text-[#b6b6b6] text-sm leading-relaxed">
            © 2025 Latino Hustlers Academy. All rights reserved.
            <br />
            Privacy Policy • Terms of Service • Cookie Policy
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
