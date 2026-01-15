import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { ArrowRight, Download, Mail } from "lucide-react";
import heroBg from "@assets/generated_images/dark_circuit_board_background_with_neon_blue_accents.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Circuit Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="inline-block px-3 py-1 mb-4 border border-primary/30 rounded-full bg-primary/5 backdrop-blur-sm">
            <span className="text-primary font-mono text-xs tracking-widest">SYSTEM ONLINE</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-orbitron mb-4 tracking-tight">
            DARSHAN<span className="text-primary">.G</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl md:text-3xl text-foreground/80 font-rajdhani font-light mb-6 h-16 md:h-12"
        >
          <Typewriter
            options={{
              strings: [
                "Electrical Engineer",
                "Embedded Systems Developer",
                "EV & IoT Innovator",
                "Tech Enthusiast",
              ],
              autoStart: true,
              loop: true,
              delay: 50,
              deleteSpeed: 30,
            }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="max-w-2xl text-muted-foreground font-rajdhani text-lg md:text-xl mb-10 leading-relaxed"
        >
          Designing intelligent electrical systems powered by innovation.
          Bridging the gap between hardware and software to build the future of technology.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col md:flex-row gap-4 w-full md:w-auto"
        >
          <a
            href="#projects"
            className="group relative px-8 py-3 bg-primary text-background font-bold font-rajdhani text-lg uppercase tracking-widest overflow-hidden rounded-sm"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              View Projects <ArrowRight size={18} />
            </span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </a>

          <a
            href="https://drive.google.com/drive/folders/1ja3SytJEiQcJlIB7TQVglhpIZuXqZ5lX?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-3 border border-foreground/20 hover:border-primary text-foreground hover:text-primary font-bold font-rajdhani text-lg uppercase tracking-widest transition-all rounded-sm flex items-center justify-center gap-2 bg-background/50 backdrop-blur-sm"
          >
            <Download size={18} /> Resume
          </a>

          <a
            href="#contact"
            className="group px-8 py-3 border border-foreground/20 hover:border-primary text-foreground hover:text-primary font-bold font-rajdhani text-lg uppercase tracking-widest transition-all rounded-sm flex items-center justify-center gap-2 bg-background/50 backdrop-blur-sm"
          >
            <Mail size={18} /> Contact
          </a>
        </motion.div>
      </div>
      
      {/* Animated Lines/Decorations */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      <div className="absolute bottom-0 left-1/4 w-px h-32 bg-gradient-to-t from-primary/50 to-transparent"></div>
      <div className="absolute bottom-0 right-1/4 w-px h-24 bg-gradient-to-t from-primary/30 to-transparent"></div>
    </section>
  );
}
