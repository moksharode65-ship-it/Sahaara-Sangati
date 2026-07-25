import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground tracking-widest uppercase">Sahaara Sangati</h3>
            <p className="font-light leading-relaxed">
              Restoring, rebuilding, and nurturing individuals and families who have lost hope.
              Empowering them to become self-reliant and live with dignity.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/people/Sahaara-Sangati/100077592638100/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaFacebook className="w-5 h-5" /></a>
              <a href="https://www.instagram.com/sahaara_sangati?igshid=YmMyMTA2M2Y%3D" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaInstagram className="w-5 h-5" /></a>
              <a href="https://www.youtube.com/channel/UCGp3QNReCsv_RimtPnMc0Iw/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaYoutube className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/programs" className="hover:text-primary transition-colors">Our Programs</Link></li>
              <li><Link href="/impact" className="hover:text-primary transition-colors">Our Impact</Link></li>
              <li><Link href="/get-involved" className="hover:text-primary transition-colors">Get Involved</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Core Programs */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-foreground">Core Programs</h4>
            <ul className="space-y-3">
              <li className="hover:text-primary transition-colors">Community Development</li>
              <li className="hover:text-primary transition-colors">Sahaara Gaurav (HIV Care)</li>
              <li className="hover:text-primary transition-colors">Sahaara Jagruti (Awareness)</li>
              <li className="hover:text-primary transition-colors">Sahaara Kushal (Training)</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-foreground">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 shrink-0 text-primary" />
                <span>Naigaon, Vasai, Nallasopara, Chandansar, and Virar</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 shrink-0 text-primary" />
                <a href="mailto:sahaarasangati@gmail.com" className="hover:text-primary transition-colors">
                  sahaarasangati@gmail.com
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 shrink-0 text-primary" />
                <span>+91 XXXXX XXXXX</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-light">
            &copy; {new Date().getFullYear()} Sahaara Sangati (Reg.No. E-7295). All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-light">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
