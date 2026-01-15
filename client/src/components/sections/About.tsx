import { motion } from "framer-motion";
import { User, Cpu, Zap, Activity } from "lucide-react";

export default function About() {
  const stats = [
    { label: "CGPA", value: "8.5+", icon: <Activity className="text-primary" /> },
    { label: "Projects", value: "10+", icon: <Cpu className="text-primary" /> },
    { label: "Experience", value: "Fresh", icon: <Zap className="text-primary" /> },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row gap-12 items-center"
        >
          {/* Text Content */}
          <div className="flex-1">
            <h2 className="text-primary font-mono text-sm tracking-widest mb-2">01. / WHO AM I</h2>
            <h3 className="text-4xl md:text-5xl font-orbitron font-bold mb-8">
              ENGINEER. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">INNOVATOR.</span> LEADER.
            </h3>
            
            <div className="prose prose-invert max-w-none font-rajdhani text-lg text-muted-foreground">
              <p className="mb-4">
                I am a <strong>B.E. EEE student</strong> at RNS Institute of Technology, Bengaluru. 
                My journey is defined by a deep passion for <strong>modern technology, Electric Vehicles (EVs), IoT, and Formula F1</strong>.
              </p>
              <p className="mb-6">
                Unlike a traditional electrical engineer, I bridge the gap between hardware and software. 
                From designing circuit logic for agricultural EVs to building full-stack web applications for health advisory, 
                I thrive on solving complex problems with interdisciplinary solutions.
              </p>
              <p>
                A fast learner and a natural team leader, I believe in engineering that impacts the real world—cleaner, smarter, and faster.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 border-t border-white/10 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                    {stat.icon}
                    <span className="text-3xl font-orbitron font-bold text-white">{stat.value}</span>
                  </div>
                  <span className="text-sm font-mono text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual/Image Area (Abstract Representation) */}
          <div className="flex-1 flex justify-center relative">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 border border-dashed border-cyan-400/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 bg-primary/10 rounded-full backdrop-blur-md flex items-center justify-center border border-primary/50 shadow-[0_0_30px_rgba(0,191,255,0.3)]">
                  <User size={64} className="text-primary" />
                </div>
              </div>
              {/* Floating tech badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-0 bg-card border border-primary/30 px-4 py-2 rounded-md shadow-lg"
              >
                <span className="font-mono text-primary text-xs">IOT_ENABLED</span>
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-0 bg-card border border-primary/30 px-4 py-2 rounded-md shadow-lg"
              >
                <span className="font-mono text-primary text-xs">EV_ARCHITECT</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
