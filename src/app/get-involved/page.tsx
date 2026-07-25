"use client";

import { Hand, Briefcase, HandshakeIcon, Send } from "lucide-react";
import Image from "next/image";

export default function GetInvolvedPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      <section className="pt-32 pb-16 px-4 bg-zinc-950 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/get-involved-bg.jpg" 
            alt="Volunteers" 
            fill 
            className="object-cover opacity-20"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1593113563332-e147ce3edca5?auto=format&fit=crop&q=80&w=2000";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950" />
        </div>
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white">Get Involved</h1>
          <p className="text-xl text-zinc-400 font-light">
            Become a part of our mission. Your time, skills, and resources can make a lasting difference.
          </p>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          
          {/* Volunteer Application Form */}
          <div className="space-y-8 p-8 md:p-12 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Hand className="w-32 h-32 text-white" />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-2">Volunteer With Us</h2>
              <p className="text-zinc-400 mb-8">Join our active community of volunteers.</p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300">First Name</label>
                    <input type="text" className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300">Last Name</label>
                    <input type="text" className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-300">Email Address</label>
                  <input type="email" className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-300">Phone Number</label>
                  <input type="tel" className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="+91 XXXXX XXXXX" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-300">Area of Interest</label>
                  <select className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option>Education & Teaching</option>
                    <option>Healthcare & Medical Camp</option>
                    <option>Event Management</option>
                    <option>Fundraising</option>
                    <option>Other</option>
                  </select>
                </div>

                <button type="button" className="w-full inline-flex justify-center items-center gap-2 bg-primary text-primary-foreground font-bold rounded-xl px-4 py-4 hover:bg-primary/90 transition-colors mt-4">
                  Submit Application <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>

          {/* Other Ways to Help */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Other Ways to Help</h2>
              <div className="space-y-6">
                <div className="flex gap-6 p-6 rounded-2xl bg-zinc-900 border border-white/10 hover:border-secondary/50 transition-colors">
                  <Briefcase className="w-10 h-10 text-secondary shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Corporate Partnerships</h3>
                    <p className="text-zinc-400">Partner with us for your CSR initiatives. We offer tailored programs that align with your corporate values and make a significant social impact.</p>
                  </div>
                </div>
                
                <div className="flex gap-6 p-6 rounded-2xl bg-zinc-900 border border-white/10 hover:border-primary/50 transition-colors">
                  <HandshakeIcon className="w-10 h-10 text-primary shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Sponsorship Opportunities</h3>
                    <p className="text-zinc-400">Sponsor a child's education, an adult's vocational training, or a family's monthly ration. Direct sponsorships create one-to-one impact.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/20 to-zinc-950 border border-primary/20 text-center space-y-6">
              <h3 className="text-2xl font-bold text-white">Make a Donation</h3>
              <p className="text-zinc-300">Monetary contributions are crucial to sustaining our programs. Every rupee helps.</p>
              <a href="/donate" className="inline-block px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">
                View Donation Options
              </a>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
