import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function Interests() {
  const interests = [
    { name: "Formula F1", emoji: "🏎️" },
    { name: "Cricket", emoji: "🏏" },
    { name: "Dancing", emoji: "💃" },
    { name: "Tech News", emoji: "⚡" },
  ];

  return (
    <section className="py-20 border-t border-white/5 bg-black/20">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-orbitron font-bold mb-8 flex items-center justify-center gap-3">
          <Zap className="text-primary" /> PERSONAL INTERESTS
        </h3>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {interests.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="flex flex-col items-center gap-4 group cursor-default"
            >
              <div className="w-20 h-20 flex items-center justify-center bg-white/5 rounded-full border border-white/10 text-4xl group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(0,191,255,0.3)] transition-all">
                {item.emoji}
              </div>
              <span className="font-rajdhani font-medium text-lg text-muted-foreground group-hover:text-primary transition-colors">
                {item.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
