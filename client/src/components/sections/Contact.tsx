import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-primary font-mono text-sm tracking-widest mb-2">05. / GET IN TOUCH</h2>
            <h3 className="text-4xl md:text-5xl font-orbitron font-bold mb-8">
              LET'S BUILD THE <br />
              <span className="text-primary">FUTURE TOGETHER</span>
            </h3>
            
            <p className="font-rajdhani text-lg text-muted-foreground mx-auto max-w-2xl">
              Whether you have a project in mind, need an embedded systems engineer, or just want to talk about F1 strategies—I'm all ears.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card/30 backdrop-blur-sm border border-white/10 p-6 rounded-xl text-center group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Mail />
              </div>
              <p className="text-sm text-muted-foreground font-mono mb-1">Email</p>
              <a href="mailto:darshangangarudraiah@gmail.com" className="font-bold hover:text-primary transition-colors block">darshangangarudraiah@gmail.com</a>
            </div>

            <div className="bg-card/30 backdrop-blur-sm border border-white/10 p-6 rounded-xl text-center group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Phone />
              </div>
              <p className="text-sm text-muted-foreground font-mono mb-1">Phone</p>
              <a href="tel:+918197230355" className="font-bold hover:text-primary transition-colors block">+91 81972 30355</a>
            </div>

            <div className="bg-card/30 backdrop-blur-sm border border-white/10 p-6 rounded-xl text-center group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MapPin />
              </div>
              <p className="text-sm text-muted-foreground font-mono mb-1">Location</p>
              <p className="font-bold">Bengaluru, India</p>
            </div>
          </div>

          <div className="flex justify-center gap-6 mt-12">
            <a href="https://www.linkedin.com/in/darshan-g-86ab54260" target="_blank" rel="noopener noreferrer" className="p-4 border border-white/20 rounded-full hover:bg-primary hover:text-background hover:border-primary transition-all group">
              <Linkedin className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="https://github.com/DarshanGangarudraiah" target="_blank" rel="noopener noreferrer" className="p-4 border border-white/20 rounded-full hover:bg-primary hover:text-background hover:border-primary transition-all group">
              <Github className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-20 py-8 border-t border-white/10 text-center">
        <p className="font-mono text-sm text-muted-foreground">
          © {new Date().getFullYear()} Darshan G. All rights reserved. <br />
          Designed & Built with <span className="text-primary">⚡</span>
        </p>
      </div>
    </section>
  );
}

