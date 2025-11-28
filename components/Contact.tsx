"use client";
import { useState, FormEvent } from 'react';
import { Send, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Fake API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 bg-paper">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Contact Info Sidebar */}
        <div className="bg-stone-900 text-stone-50 p-10 md:w-1/3 flex flex-col justify-between">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-primary">Let&apos;s Talk!</h3>
            <p className="text-stone-300 mb-8">
              Open for commissions and collaborations. Tell me about your project!
            </p>
          </div>
          
          {/* <div className="space-y-4">
            <h4 className="font-bold text-stone-400 uppercase text-sm tracking-wider">Follow Me</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors"><Instagram /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin /></a>
            </div>
          </div> */}
        </div>

        {/* Form */}
        <div className="p-10 md:w-2/3">
          {status === 'success' ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <Send size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-800">Message Sent!</h3>
              <p className="text-text-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
              <button onClick={() => setStatus('idle')} className="text-primary font-bold hover:underline">Send another?</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700">Name</label>
                  <input type="text" required className="w-full p-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="Jane Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700">Email</label>
                  <input type="email" required className="w-full p-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="jane@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Project Type</label>
                <select className="w-full p-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white">
                  <option>Character Illustration</option>
                  <option>Couple Art</option>
                  <option>Environment / Background</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Message</label>
                <textarea required rows={4} className="w-full p-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="Tell me about your idea..."></textarea>
              </div>

              <button 
                disabled={status === 'submitting'}
                type="submit" 
                className="w-full py-4 bg-primary text-stone-900 font-bold rounded-xl hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}