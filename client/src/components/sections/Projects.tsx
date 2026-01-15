import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Microscope, Zap, Leaf, Activity } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Agriculture EV",
      role: "Lead Designer",
      category: "Hardware",
      shortDesc: "Low-cost multipurpose electric vehicle architecture for sustainable farming.",
      fullDesc: "Designed and prototyped a low-cost, multipurpose Electric Vehicle tailored for agricultural needs. The system integrates BLDC motors with a custom controller logic powered by ESP8266. Key features include soil moisture sensing, automated irrigation control triggers, and a modular chassis design for varying farm loads.",
      tech: ["BLDC Motors", "ESP8266", "IoT", "EV Architecture", "C++"],
      icon: <Leaf className="text-green-400" size={32} />,
      color: "border-green-500/50",
      gradient: "from-green-500/20 to-transparent",
    },
    {
      id: 2,
      title: "Prepaid Energy Meter",
      role: "Developer",
      category: "IoT",
      shortDesc: "GSM-based smart energy management system with prepaid billing.",
      fullDesc: "Developed a smart energy meter system using Arduino UNO and GSM modules. The system allows users to recharge their electricity balance via SMS. It monitors real-time consumption and automatically disconnects power when the balance reaches zero, sending usage alerts to the user's mobile phone.",
      tech: ["Arduino UNO", "GSM Module", "Sensors", "C++", "Circuit Design"],
      icon: <Zap className="text-yellow-400" size={32} />,
      color: "border-yellow-500/50",
      gradient: "from-yellow-500/20 to-transparent",
    },
    {
      id: 3,
      title: "Health Advisor",
      role: "Full Stack Dev",
      category: "Web",
      shortDesc: "Interactive health monitoring and advisory web platform.",
      fullDesc: "A responsive web application helping users track basic health metrics. Features include BMI calculation, calorie tracking, and general health tips. Built with vanilla HTML, CSS, and JavaScript to ensure maximum performance and accessibility.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      icon: <Activity className="text-red-400" size={32} />,
      link: "https://darshangangarudraiah.github.io/Health-advisor/",
      github: "https://github.com/DarshanGangarudraiah/Health-advisor",
      color: "border-red-500/50",
      gradient: "from-red-500/20 to-transparent",
    },
    {
      id: 4,
      title: "Wireless Power Array",
      role: "Researcher",
      category: "R&D",
      shortDesc: "Concept demonstration of wireless power transmission.",
      fullDesc: "Experimental setup demonstrating wireless power transfer using inductive coupling. Utilized IC 555 timers to generate high-frequency oscillating signals driving the transmitter coil. Successfully powered a light array wirelessly over a short distance, proving concepts for future EV charging applications.",
      tech: ["IC 555", "Inductive Coupling", "Power Electronics", "Circuit Analysis"],
      icon: <Microscope className="text-blue-400" size={32} />,
      color: "border-blue-500/50",
      gradient: "from-blue-500/20 to-transparent",
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 className="text-primary font-mono text-sm tracking-widest mb-2">03. / PORTFOLIO</h2>
            <h3 className="text-4xl font-orbitron font-bold">ENGINEERING PROJECTS</h3>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-mono text-primary">HARDWARE</span>
            <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-mono text-primary">SOFTWARE</span>
            <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-mono text-primary">IoT</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Dialog key={project.id}>
              <DialogTrigger asChild>
                <motion.div
                  whileHover={{ y: -5 }}
                  className={`group relative overflow-hidden bg-card border ${project.color} rounded-xl p-8 cursor-pointer transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,0,0,0.5)]`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  <div className="relative z-10 flex justify-between items-start mb-6">
                    <div className="p-3 bg-background/50 backdrop-blur-md rounded-lg border border-white/10">
                      {project.icon}
                    </div>
                    <Badge variant="outline" className="font-mono">{project.category}</Badge>
                  </div>

                  <h4 className="relative z-10 text-2xl font-orbitron font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="relative z-10 text-muted-foreground font-rajdhani text-lg mb-6 line-clamp-2">
                    {project.shortDesc}
                  </p>

                  <div className="relative z-10 flex flex-wrap gap-2 mb-6">
                    {project.tech.slice(0, 3).map((t, i) => (
                      <span key={i} className="text-xs font-mono text-white/50 bg-white/5 px-2 py-1 rounded">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-xs font-mono text-white/50 bg-white/5 px-2 py-1 rounded">+{project.tech.length - 3}</span>
                    )}
                  </div>

                  <div className="relative z-10 flex items-center text-primary font-bold font-rajdhani text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                    View Details <ExternalLink size={14} className="ml-2" />
                  </div>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-card border-primary/20">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-orbitron text-primary">{project.title}</DialogTitle>
                  <DialogDescription className="font-mono text-white/70">
                    Role: {project.role} | Category: {project.category}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="mt-4 space-y-6">
                  <p className="text-foreground/90 font-rajdhani text-lg leading-relaxed">
                    {project.fullDesc}
                  </p>
                  
                  <div>
                    <h5 className="font-bold text-sm text-white/50 mb-3 uppercase tracking-wider">Technologies Used</h5>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, i) => (
                        <Badge key={i} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                     {project.link && (
                       <a href={project.link} target="_blank" rel="noopener noreferrer">
                         <Button className="font-rajdhani font-bold">
                           <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                         </Button>
                       </a>
                     )}
                     <a href={project.github || "https://github.com/DarshanGangarudraiah"} target="_blank" rel="noopener noreferrer">
                       <Button variant="outline" className="font-rajdhani font-bold border-primary/50 text-primary hover:bg-primary/10">
                         <Github className="mr-2 h-4 w-4" /> View Code
                       </Button>
                     </a>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
