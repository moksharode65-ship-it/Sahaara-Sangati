"use client";

import Image from "next/image";
import { HeartHandshake, Copy, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function DonatePage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      {/* Header */}
      <section className="pt-32 pb-16 px-4 bg-primary/10 relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/donate-bg.jpg" 
            alt="Donate Background" 
            fill 
            className="object-cover opacity-20"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1593113563332-e147ce3edca5?auto=format&fit=crop&q=80&w=2000";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <HeartHandshake className="w-16 h-16 text-primary mx-auto" />
          <h1 className="text-4xl md:text-6xl font-black text-foreground">Support Our Cause</h1>
          <p className="text-xl text-muted-foreground font-light">
            Your contribution helps us restore hope and build futures for marginalized communities.
          </p>
        </div>
      </section>

      {/* Donation Options */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          
          {/* UPI Donation Section */}
          <div className="p-8 md:p-12 rounded-3xl bg-card border border-border shadow-sm flex flex-col items-center text-center space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-green-500/30">
                Secure Payment
              </div>
            </div>
            
            <h2 className="text-3xl font-bold text-foreground">Donate via UPI</h2>
            <p className="text-muted-foreground">Scan the QR code using any UPI app like GPay, PhonePe, or Paytm.</p>
            
            <div className="w-64 h-64 bg-white rounded-2xl p-4 flex items-center justify-center relative shadow-[0_0_50px_rgba(255,153,51,0.2)]">
              {/* QR Code Placeholder (Using Logo) */}
              <div className="relative w-full h-full border-4 border-dashed border-zinc-200 rounded-xl flex items-center justify-center overflow-hidden">
                <Image 
                  src="/logo.png" 
                  alt="QR Code Placeholder" 
                  fill 
                  className="object-cover opacity-50"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1593113563332-e147ce3edca5?auto=format&fit=crop&q=80&w=400";
                  }}
                />
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center p-4">
                  <span className="text-black font-bold text-lg text-center leading-tight">
                    PLACEHOLDER FOR QR CODE
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full space-y-4">
              <p className="text-sm font-semibold text-zinc-500 uppercase tracking-widest">Or use UPI ID</p>
              <div className="flex items-center justify-between p-4 bg-muted rounded-xl border border-border group hover:border-primary/50 transition-colors cursor-pointer">
                <span className="text-lg font-mono text-foreground group-hover:text-primary transition-colors">donate@sahaarasangati</span>
                <Copy className="w-5 h-5 text-zinc-500 group-hover:text-primary transition-colors" />
              </div>
            </div>
          </div>

          {/* Bank Transfer Details */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-foreground">Bank Transfer</h2>
            <p className="text-muted-foreground">You can also donate directly to our NGO bank account via NEFT/RTGS/IMPS.</p>
            
            <div className="space-y-4">
              {[
                { label: "Account Name", value: "Sahaara Sangati" },
                { label: "Account Number", value: "XXXXX XXXXX XXXXX" },
                { label: "Bank Name", value: "State Bank of India" },
                { label: "Branch", value: "Vasai West" },
                { label: "IFSC Code", value: "SBIN000XXXX" },
              ].map((detail, idx) => (
                <div key={idx} className="flex flex-col p-4 bg-muted rounded-xl border border-border">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">{detail.label}</span>
                  <span className="text-lg text-foreground font-medium">{detail.value}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-secondary/10 border border-secondary/20 rounded-2xl flex gap-4 items-start">
              <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-1" />
              <div className="space-y-2">
                <h4 className="font-bold text-foreground">Tax Exemption</h4>
                <p className="text-sm text-foreground/80">
                  All donations are eligible for tax deduction under section 80G of the Income Tax Act. 
                  Please contact us after your donation to receive your receipt.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
