"use client";

import Image from "next/image";
import { HeartHandshake, Shield, BookOpen, Users, CheckCircle } from "lucide-react";

export default function ProgramsPage() {
  const programs = [
    {
      id: "community",
      title: "Community Development Program",
      locations: "Nallasopara and Chandansar",
      icon: Users,
      desc: "Comprehensive support focusing on family welfare and social development.",
      points: ["Community welfare", "Family support", "Education initiatives", "Health assistance", "Social development activities"],
      image: "program-community.jpg"
    },
    {
      id: "gaurav",
      title: "Sahaara Gaurav (HIV Care & Counselling)",
      locations: "Vasai-Virar Region",
      icon: HeartHandshake,
      desc: "Dedicated care for HIV-infected and affected families to reduce stigma and social isolation.",
      points: ["HIV counseling", "Medical & emotional support", "Monthly ration assistance", "Family rehabilitation", "Currently supporting 150+ beneficiaries"],
      image: "program-gaurav.jpg"
    },
    {
      id: "jagruti",
      title: "Sahaara Jagruti (Awareness Programs)",
      locations: "Various Communities",
      icon: Shield,
      desc: "Educational programs aiming to spread vital awareness on health and rights.",
      points: ["Health & HIV awareness", "Social issues", "Women's rights", "Community education", "Youth development"],
      image: "program-jagruti.jpg"
    },
    {
      id: "kushal",
      title: "Sahaara Kushal (Training Programs)",
      locations: "Training Centers",
      icon: BookOpen,
      desc: "Skill building initiatives designed to create self-reliance and financial independence.",
      points: ["Job placement support", "Vocational training", "Adult literacy programs", "Women's empowerment workshops", "Teen life-skills sessions"],
      image: "program-kushal.jpg"
    }
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      <section className="pt-32 pb-16 px-4 bg-primary/10 relative overflow-hidden border-b border-border">
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-foreground">Our Programs</h1>
          <p className="text-xl text-muted-foreground font-light">
            Targeted initiatives designed to restore, rebuild, and nurture.
          </p>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto space-y-24">
          {programs.map((program, idx) => (
            <div key={program.id} className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>
              <div className="w-full md:w-1/2 relative h-[400px] rounded-3xl overflow-hidden border border-border group">
                <Image 
                  src={`/${program.image}`} 
                  alt={program.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800";
                  }}
                />
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border text-muted-foreground">
                  <program.icon className="w-5 h-5 text-primary" />
                  <span className="font-semibold uppercase tracking-wider text-xs">{program.locations}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">{program.title}</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">{program.desc}</p>
                <ul className="space-y-3 pt-4">
                  {program.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-secondary shrink-0" />
                      <span className="text-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
