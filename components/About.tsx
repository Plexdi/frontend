import Image from 'next/image';
import { Palette, Heart, Coffee } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 bg-paper">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Image Side */}
          <div className="relative order-2 md:order-1">
            <div className="absolute inset-0 bg-primary/20 rounded-[3rem] rotate-3 transform"></div>
            <div className="relative h-[500px] w-full rounded-[3rem] overflow-hidden border-4 border-white shadow-xl">
              <Image 
                src="/Miana.jpg" 
                alt="Artist Portrait"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Text Side */}
          <div className="order-1 md:order-2 space-y-8">
            <h2 className="text-4xl font-bold">About The Artist</h2>
            <div className="prose prose-stone text-text-muted text-lg">
              <p>
                Hello! I&apos;m a digital illustrator based in Portugal. 
                I&apos;ve been drawing since I could hold a pencil, and I love turning 
                complex feelings into soft, approachable visuals.
              </p>
              <p>
                My work is heavily inspired by Ghibli films, and 
                video game lore. When I&apos;m not drawing, I&apos;m probably drinking Bubble Tea, 
                playing Stardew Valley, or petting a cat.
              </p>
            </div>

            {/* Tools/Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-xl shadow-sm border-l-4 border-primary">
                <div className="flex items-center gap-3 mb-2">
                  <Palette className="text-primary" size={20} />
                  <h3 className="font-bold">Tools</h3>
                </div>
                <p className="text-sm text-text-muted">Kira, After Efftcts</p>
              </div>
              
              <div className="p-4 bg-white rounded-xl shadow-sm border-l-4 border-primary">
                <div className="flex items-center gap-3 mb-2">
                  <Heart className="text-primary" size={20} />
                  <h3 className="font-bold">Loves</h3>
                </div>
                <p className="text-sm text-text-muted">Fantasy, Cats, Warm Colors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}