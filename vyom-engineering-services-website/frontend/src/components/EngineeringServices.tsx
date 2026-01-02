import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Zap, Sun, Thermometer, Cpu, Database, Plane, ScanLine } from 'lucide-react';

export default function EngineeringServices() {
  const services = [
    {
      title: 'Drone Services',
      description: 'Advanced aerial solutions for surveys, inspections, and monitoring using cutting-edge drone technology.',
      image: '/assets/generated/drone-windmill-inspection.dim_800x600.jpg',
      icon: Plane,
      features: [
        'Aerial surveys & mapping',
        'Windmill inspections',
        'High-resolution imaging',
        'Thermal analysis'
      ]
    },
    {
      title: 'EV Charging Installation',
      description: 'Complete electric vehicle charging infrastructure setup for residential, commercial, and public spaces.',
      image: '/assets/generated/ev-charging-installation.dim_600x400.jpg',
      icon: Zap,
      features: [
        'Fast charging stations',
        'Smart charging solutions',
        'Installation & commissioning',
        'Maintenance support'
      ]
    },
    {
      title: 'Solar & LED Street Lights',
      description: 'Energy-efficient LED street lighting installation for sustainable urban and rural infrastructure.',
      image: '/assets/generated/solar-led-inspection.dim_600x400.jpg',
      icon: Sun,
      features: [
        'LED street light installation',
        'Energy efficiency analysis',
        'Sustainable solutions',
        'Smart lighting systems'
      ]
    },
    {
      title: 'Solar Plant Inspection',
      description: 'Comprehensive solar plant inspection using advanced drones and AI technology for optimal panel analysis and maintenance efficiency.',
      image: '/assets/generated/solar-plant-inspection.dim_600x400.jpg',
      icon: ScanLine,
      features: [
        'AI-powered panel analysis',
        'Drone-based inspections',
        'Defect detection',
        'Maintenance optimization'
      ]
    },
    {
      title: 'IR Thermography',
      description: 'Professional thermal imaging inspection services for predictive maintenance and fault detection.',
      image: '/assets/generated/ir-thermography-service.dim_600x400.jpg',
      icon: Thermometer,
      features: [
        'Electrical system scanning',
        'Thermal anomaly detection',
        'Preventive maintenance',
        'Detailed thermal reports'
      ]
    },
    {
      title: 'Electrical Systems O&M',
      description: 'Comprehensive operations and maintenance services for electrical systems, panels, and infrastructure.',
      image: '/assets/generated/electrical-systems-om.dim_600x400.jpg',
      icon: Cpu,
      features: [
        'System monitoring',
        'Preventive maintenance',
        'Emergency repairs',
        'Performance optimization'
      ]
    },
    {
      title: 'Data Centers',
      description: 'Expert data center infrastructure services including setup, maintenance, and optimization.',
      image: '/assets/generated/data-center-services.dim_600x400.jpg',
      icon: Database,
      features: [
        'Infrastructure setup',
        'Cooling system management',
        'Power distribution',
        '24/7 monitoring'
      ]
    }
  ];

  return (
    <section id="engineering-services" className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
            <Cpu className="h-7 w-7 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Engineering & Drone Solutions
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive engineering services combining advanced technology with expert execution for modern infrastructure needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="aspect-video w-full overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <IconComponent className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <IconComponent className="h-5 w-5 text-primary flex-shrink-0" />
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
