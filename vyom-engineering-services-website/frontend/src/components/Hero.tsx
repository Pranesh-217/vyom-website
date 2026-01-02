import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative w-full bg-gradient-to-br from-primary via-primary/90 to-primary/80">
      <div className="relative min-h-[500px] md:min-h-[600px] w-full">
        <div className="container py-16 md:py-20">
          <div className="flex flex-col items-center text-center space-y-8">
            {/* Enlarged Logo as Main Visual Focus */}
            <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
              <img
                src="/assets/generated/vyom-logo-circular-transparent.dim_200x200.png"
                alt="Vyom Engineering Services Logo"
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>

            {/* White Text Content */}
            <div className="max-w-3xl space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Engineering Excellence in Every Service
              </h1>
              <p className="text-xl md:text-2xl text-white font-medium max-w-2xl mx-auto">
                Leading provider of advanced drone services and comprehensive engineering solutions for industrial and commercial applications.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="text-base bg-white text-primary hover:bg-white/90 w-full sm:w-auto"
                  onClick={() => scrollToSection('engineering-services')}
                >
                  Explore Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-base border-2 border-white text-white hover:bg-white/10 hover:text-white w-full sm:w-auto"
                  onClick={() => scrollToSection('contact')}
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
