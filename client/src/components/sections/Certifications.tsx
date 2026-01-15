import { motion } from "framer-motion";
import { Award, Star } from "lucide-react";

export default function Certifications() {
  const certs = [
    {
      title: "Project Management Certification",
      issuer: "PMI / Recognized Body",
      score: "97.08%",
      icon: <Award className="text-yellow-400" />,
    },
    {
      title: "Design Team Head",
      issuer: "Sports Club & Chiranuthana Club",
      score: "Leadership",
      icon: <Star className="text-primary" />,
    },
    {
      title: "Sponsorship Committee",
      issuer: "College Fest",
      score: "Management",
      icon: <Star className="text-purple-400" />,
    },
  ];

  return (
    <section className="py-20 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <h2 className="text-primary font-mono text-sm tracking-widest mb-2 text-center">04. / ACHIEVEMENTS</h2>
        <h3 className="text-3xl md:text-4xl font-orbitron font-bold text-center mb-12">CERTIFICATIONS & LEADERSHIP</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-card border border-white/10 p-6 rounded-lg relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {cert.icon}
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-full text-foreground group-hover:text-primary transition-colors">
                  {cert.icon}
                </div>
              </div>
              
              <h4 className="text-xl font-bold font-orbitron mb-2 group-hover:text-primary transition-colors">
                {cert.title}
              </h4>
              <p className="text-muted-foreground font-rajdhani mb-4">{cert.issuer}</p>
              
              <div className="inline-block px-3 py-1 bg-primary/10 border border-primary/20 rounded text-sm font-mono text-primary">
                {cert.score}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
