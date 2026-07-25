"use client";

import Image from "next/image";
import { Users, History, Target, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      {/* Header */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-black">Our Story</h1>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            From a humble beginning to a sustainable community development model.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-stretch">
          <div className="relative h-full min-h-[500px] rounded-3xl overflow-hidden border border-border">
            <Image 
              src="/IDK.jpg" 
              alt="Sahaara Sangati Works" 
              fill 
              className="object-cover"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800";
              }}
            />
          </div>
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary border border-primary/30">
              <History className="w-5 h-5" />
              <span className="font-semibold uppercase tracking-wider text-sm">Founded in 2002</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">How It All Began</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Sahaara Sangati, a social secular NGO working in Vasai Virar Mahanagar Palika region. Its origination was initiated by members Mr. Vinny Varghese and Mrs. Mini Varghese in the year 2002. During their social meetings they pondered over the problems in and around their residency. They found problems like HIV affected and infected people, old and sick, abandoned by their families living in nearby slums without medical care. Initially they started helping by taking them to hospital and getting medicines from government hospitals. It was found that they were financially very weak and there is no food in their house. Sahaara Sangati started supplying monthly ration.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              The wise counsel and timely help in kind was very supportive to the family members and slowly the elder family members started working and earning. They were able to fight the disease, the stigma & the poverty, and provide children education. Slowly they became independent and Sahaara Sangati diverted the monthly ration to other needy and infected people. Today, directly or indirectly Sahaara Sangati reaches out to around 150 members of HIV infected and affected people, and have 50 members registered for counseling and care. Thus solving this social problem from the root cause.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Also street children and runaways from homes were referred by other organizations found their way into Sahaara Sangati and found a place to grow and enrich their lives. Now many of the beneficiaries have grown in wisdom and stature and also hold positions as trustees in the Board. In 2011 the members with help of other like-minded friends registered the trust and in year 2016 received 80G certification also.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              In Mumbai, there are many organizations working for various purposes but beyond Bhayander, the boundary line of Mumbai there is a lack of NGOs and organizations. Sahaara Sangati works among the dwellers of this region of Naigaon, Vasai, Nallasopara and Virar. We are working here to save and guide street children, old and destitute, HIV infected and affected families mostly children and women who lost their sole bread earner.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Our dream is to provide shelter, education, strengthen them and give them a family atmosphere. To teach dignity and develop skills so that they can stand on their own feet. We are reaching to a generation who has lost hope and challenging them to start afresh.
            </p>
            <p className="text-zinc-400 leading-relaxed text-lg font-semibold text-primary">
              Sahaara Sangati is running Balwadis, tuition classes, Adult Literacy, Women's empowerment, Teenager’s Life skill Sessions, Provides Job Placements, Medical Support and Conducts Different Awareness Programs.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-4 bg-muted border-y border-border">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center">
            <h2 className="text-4xl font-bold">Our Core Values</h2>
            <p className="text-muted-foreground mt-4">The foundation of Sahaara Sangati is built on these principles.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Compassion", "Human Dignity", "Community Empowerment", 
              "Education", "Healthcare Accessibility", "Self-Reliance",
              "Inclusion", "Social Justice"
            ].map((value, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col items-center text-center gap-4 hover:border-primary/50 transition-colors">
                <Heart className="w-8 h-8 text-secondary" />
                <h3 className="font-bold text-lg">{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}
