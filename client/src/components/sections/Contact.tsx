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
        <div className="flex flex-col md:flex-row gap-16">
          
          <div className="flex-1">
            <h2 className="text-primary font-mono text-sm tracking-widest mb-2">05. / GET IN TOUCH</h2>
            <h3 className="text-4xl md:text-5xl font-orbitron font-bold mb-8">
              LET'S BUILD THE <br />
              <span className="text-primary">FUTURE TOGETHER</span>
            </h3>
            
            <p className="font-rajdhani text-lg text-muted-foreground mb-12 max-w-md">
              Whether you have a project in mind, need an embedded systems engineer, or just want to talk about F1 strategies—I'm all ears.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded text-primary">
                  <Mail />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-mono">Email</p>
                  <a href="mailto:darshan.g@example.com" className="font-bold hover:text-primary transition-colors">darshan.g@example.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded text-primary">
                  <Phone />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-mono">Phone</p>
                  <a href="tel:+919876543210" className="font-bold hover:text-primary transition-colors">+91 98765 43210</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded text-primary">
                  <MapPin />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-mono">Location</p>
                  <p className="font-bold">Bengaluru, India</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              <a href="#" className="p-3 border border-white/20 rounded-full hover:bg-primary hover:text-background hover:border-primary transition-all">
                <Linkedin />
              </a>
              <a href="#" className="p-3 border border-white/20 rounded-full hover:bg-primary hover:text-background hover:border-primary transition-all">
                <Github />
              </a>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-card/50 backdrop-blur-sm border border-white/10 p-8 rounded-2xl">
              <h4 className="text-2xl font-orbitron font-bold mb-6">Send a Message</h4>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-mono text-muted-foreground">Name</label>
                    <Input placeholder="John Doe" className="bg-background/50 border-white/10 focus-visible:ring-primary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-mono text-muted-foreground">Email</label>
                    <Input placeholder="john@example.com" className="bg-background/50 border-white/10 focus-visible:ring-primary" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-mono text-muted-foreground">Subject</label>
                  <Input placeholder="Project Inquiry" className="bg-background/50 border-white/10 focus-visible:ring-primary" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-mono text-muted-foreground">Message</label>
                  <Textarea placeholder="Tell me about your project..." className="min-h-[150px] bg-background/50 border-white/10 focus-visible:ring-primary" />
                </div>

                <Button className="w-full h-12 text-lg font-bold font-rajdhani uppercase tracking-wider bg-primary text-background hover:bg-cyan-400">
                  Send Message
                </Button>
              </form>
            </div>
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
