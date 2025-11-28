import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-4 relative bg-paper">
      <div className="max-w-3xl space-y-6 animate-fade-in">
        <span className="inline-block py-1 px-3 rounded-full bg-primary-light text-text-muted text-sm font-semibold tracking-wide uppercase mb-4 border border-primary/20">
          Digital Artist & Animations
        </span>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-text-main tracking-tight">
          Creating <span className="text-primary hover:text-primary-hover transition-colors duration-300">Warm Worlds</span> <br /> & Cozy Characters
        </h1>
        
        <p className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
          Hi, I&apos;m Miana. I draw things that make you feel at home. 
          Specializing in character design, and fan art.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link 
            href="#gallery"
            className="px-8 py-4 bg-primary text-text-main font-bold rounded-full hover:bg-primary-hover hover:scale-105 transform transition-all shadow-lg shadow-primary/20"
          >
            View Gallery
          </Link>
          <Link 
            href="#contact"
            className="px-8 py-4 bg-white border-2 border-stone-200 text-text-main font-bold rounded-full hover:border-primary hover:text-primary transition-all"
          >
            Commission Me
          </Link>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-text-muted/50">
        <ArrowDown size={32} />
      </div>
    </section>
  );
}