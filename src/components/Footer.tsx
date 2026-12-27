const Footer = () => (
  <footer className="py-8 border-t border-border text-center">
    <p className="text-muted-foreground text-sm">
      © {new Date().getFullYear()} Designed & built by{" "}
      <a href="mailto:arjunadhikari491@gmail.com" className="text-primary hover:underline">
        Arjun Adhikari
      </a>
    </p>
  </footer>
);

export default Footer;
