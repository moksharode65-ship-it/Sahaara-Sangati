"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      {/* Header */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden border-b border-border bg-primary/10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-black text-foreground">Contact Us</h1>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            We'd love to hear from you. Reach out to us for inquiries, partnerships, or support.
          </p>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground mb-1">Our Location</h4>
                    <p className="text-muted-foreground">Naigaon, Vasai, Nallasopara, Chandansar, and Virar regions.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground mb-1">Email Address</h4>
                    <a href="mailto:sahaarasangati@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                      sahaarasangati@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground mb-1">Phone Number</h4>
                    <p className="text-muted-foreground">+91 XXXXX XXXXX</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-border">
              <h4 className="text-lg font-bold text-foreground mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/people/Sahaara-Sangati/100077592638100/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                  <FaFacebook className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/sahaara_sangati?igshid=YmMyMTA2M2Y%3D" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a href="https://www.youtube.com/channel/UCGp3QNReCsv_RimtPnMc0Iw/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                  <FaYoutube className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div className="w-full h-64 bg-muted border border-border rounded-2xl flex items-center justify-center text-muted-foreground overflow-hidden relative">
               <div className="absolute inset-0 bg-white/5 flex items-center justify-center">
                  <span className="font-semibold">Map Placeholder</span>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 md:p-12 rounded-3xl bg-card border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-2">Send us a Message</h2>
            <p className="text-muted-foreground mb-8">Fill out the form below and we'll get back to you shortly.</p>
            
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Your Name</label>
                <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Email Address</label>
                <input type="email" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Subject</label>
                <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors" placeholder="How can we help you?" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Message</label>
                <textarea rows={5} className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Your message here..."></textarea>
              </div>

              <button type="button" className="w-full inline-flex justify-center items-center gap-2 bg-primary text-primary-foreground font-bold rounded-xl px-4 py-4 hover:bg-primary/90 transition-colors mt-4">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
