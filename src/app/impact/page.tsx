"use client";

import Image from "next/image";
import { TrendingUp, Award, Activity, Heart, BookOpen, Baby } from "lucide-react";

export default function ImpactPage() {
  const stats = [
    { icon: Heart, count: "150+", label: "HIV-Affected Supported", color: "text-red-500" },
    { icon: BookOpen, count: "500+", label: "Children Educated", color: "text-blue-500" },
    { icon: Baby, count: "50+", label: "Street Children Sheltered", color: "text-amber-500" },
    { icon: Activity, count: "1000+", label: "Medical Assistance Provided", color: "text-green-500" },
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      <section className="pt-32 pb-16 px-4 bg-zinc-950 relative overflow-hidden border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <TrendingUp className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-black text-white">Our Impact</h1>
          <p className="text-xl text-zinc-400 font-light">
            Real stories, real numbers, real change. See how your support transforms lives.
          </p>
        </div>
      </section>

      {/* Numbers Section */}
      <section className="py-20 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center flex flex-col items-center justify-center space-y-4 hover:bg-white/10 transition-colors">
              <stat.icon className={`w-10 h-10 ${stat.color}`} />
              <h3 className="text-4xl font-black text-white">{stat.count}</h3>
              <p className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 px-4 bg-zinc-950">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center">
            <h2 className="text-4xl font-bold">Success Stories</h2>
            <p className="text-zinc-400 mt-4">Voices of those who have overcome adversity with Sahaara Sangati.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="p-8 rounded-3xl bg-background border border-white/10 relative">
                <Award className="absolute top-8 right-8 w-8 h-8 text-primary/20" />
                <div className="space-y-6">
                  <p className="text-zinc-400 italic leading-relaxed">
                    "Before Sahaara Sangati, I had lost all hope. Their medical support and counseling gave me the strength to stand on my own feet again. Today, I am financially independent and actively help others in my community."
                  </p>
                  <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 relative overflow-hidden">
                       <Image src={`/story-${item}.jpg`} alt="Beneficiary" fill className="object-cover" onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"; }} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Beneficiary Name</h4>
                      <p className="text-sm text-zinc-500">Sahaara Kushal Graduate</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center">
            <h2 className="text-4xl font-bold">Photo Gallery</h2>
            <p className="text-zinc-400 mt-4">Glimpses of our activities and programs.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((img) => (
              <div key={img} className="relative aspect-square rounded-xl overflow-hidden border border-white/10 group cursor-pointer">
                <Image 
                  src={`/gallery-${img}.jpg`} 
                  alt={`Gallery Image ${img}`} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1593113563332-e147ce3edca5?auto=format&fit=crop&q=80&w=400";
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                  <span className="text-white font-semibold">View</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
