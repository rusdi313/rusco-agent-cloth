export default function Footer() {
  return (
    <footer className="bg-surface dark:bg-void-black w-full border-t border-blueprint-line px-margin-mobile md:px-margin-desktop py-stack-lg flex flex-col md:flex-row justify-between items-center gap-stack-md">
      <div className="flex flex-col items-center md:items-start">
        <span className="font-headline-md text-headline-md font-bold text-primary dark:text-on-primary mb-2">RUSCO</span>
        <p className="font-label-caps text-label-caps text-on-secondary-container uppercase tracking-widest text-center md:text-left">© 2024 RUSCO ARCHIVE. ALL RIGHTS RESERVED.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-stack-lg">
        <a className="font-label-caps text-label-caps text-on-secondary-container dark:text-on-tertiary-container hover:text-tech-accent transition-colors" href="#">Privacy</a>
        <a className="font-label-caps text-label-caps text-on-secondary-container dark:text-on-tertiary-container hover:text-tech-accent transition-colors" href="#">Terms</a>
        <a className="font-label-caps text-label-caps text-on-secondary-container dark:text-on-tertiary-container hover:text-tech-accent transition-colors" href="#">Shipping</a>
        <a className="font-label-caps text-label-caps text-on-secondary-container dark:text-on-tertiary-container hover:text-tech-accent transition-colors" href="#">Contact</a>
      </div>
    </footer>
  );
}
