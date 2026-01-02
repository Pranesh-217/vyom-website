import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import CanisterUrlDisplay from './CanisterUrlDisplay';
import ProjectDownload from './ProjectDownload';

export default function Footer() {
  return (
    <footer id="contact" className="bg-muted/30 border-t border-border">
      <div className="container py-12 md:py-16">
        {/* Canister URL Display Section */}
        <div className="mb-8">
          <CanisterUrlDisplay />
        </div>

        {/* Project Download Section */}
        <div className="mb-12">
          <ProjectDownload />
        </div>

        <Separator className="my-8" />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/generated/vyom-logo-new-transparent.dim_200x200.png" 
                alt="Vyom Engineering Services" 
                className="h-12 w-12 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-foreground">Vyom Engineering</span>
                <span className="text-xs text-muted-foreground">Services</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted partner for advanced drone services and comprehensive engineering solutions.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Drone Services</li>
              <li>EV Charging Installation</li>
              <li>Solar Plant Inspection</li>
              <li>IR Thermography</li>
              <li>Electrical Systems O&M</li>
              <li>Data Centers</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <button 
                  onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-foreground transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('engineering-services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-foreground transition-colors"
                >
                  Engineering Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-foreground transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>+91 93456 22330</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>info@vyonindia.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Indira Gandhi Nagar, 217A, Sankarankovil Rd, Rajapalayam, TN 626117</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2025 Vyom Engineering Services. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="h-4 w-4 text-destructive fill-destructive" /> using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
