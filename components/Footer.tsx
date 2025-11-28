export default function Footer() {
  return (
    <footer className="py-8 bg-paper border-t border-stone-200 text-center">
      <p className="text-text-muted font-medium">
        © {new Date().getFullYear()} Miana. All rights reserved.
      </p>
      {/* <div className="mt-2 flex justify-center gap-4 text-sm text-stone-400">
        <a href="#" className="hover:text-primary transition-colors">Instagram</a>
        <span>•</span>
        <a href="#" className="hover:text-primary transition-colors">Twitter</a>
        <span>•</span>
        <a href="#" className="hover:text-primary transition-colors">ArtStation</a>
      </div> */}
    </footer>
  );
}