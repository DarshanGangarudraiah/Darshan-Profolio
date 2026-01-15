import { motion } from "framer-motion";
import { Zap, Cpu, Code, Users } from "lucide-react";
import { SiPython, SiC, SiHtml5, SiCss3, SiJavascript, SiArduino } from "react-icons/si";

export default function Skills() {
  const skillCategories = [
    {
      title: "Core Electrical",
      icon: <Zap className="text-yellow-400" size={32} />,
      skills: [
        { name: "Circuit Analysis", level: 90 },
        { name: "Power Transmission", level: 85 },
        { name: "Electrical Drives", level: 80 },
        { name: "Power Electronics", level: 75 },
      ],
      color: "border-yellow-400/50",
    },
    {
      title: "Embedded & IoT",
      icon: <Cpu className="text-blue-400" size={32} />,
      skills: [
        { name: "Arduino UNO", level: 95 },
        { name: "ESP8266 / NodeMCU", level: 90 },
        { name: "GSM Modules", level: 85 },
        { name: "Signal Transmission", level: 80 },
      ],
      color: "border-blue-400/50",
    },
    {
      title: "Programming & Web",
      icon: <Code className="text-green-400" size={32} />,
      skills: [
        { name: "Python", level: 85 },
        { name: "C Programming", level: 80 },
        { name: "HTML5 / CSS3", level: 90 },
        { name: "JavaScript", level: 75 },
      ],
      color: "border-green-400/50",
    },
    {
      title: "Management",
      icon: <Users className="text-purple-400" size={32} />,
      skills: [
        { name: "Agile Methodology", level: 80 },
        { name: "Project Management", level: 85 },
        { name: "Team Leadership", level: 95 },
        { name: "Stakeholder Mgmt", level: 75 },
      ],
      color: "border-purple-400/50",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-20 bg-background/50 relative">
      {/* Background Mesh */}
      <div className="absolute inset-0 circuit-pattern opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-primary font-mono text-sm tracking-widest mb-2">02. / CAPABILITIES</h2>
          <h3 className="text-4xl font-orbitron font-bold">TECHNICAL ARSENAL</h3>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className={`bg-card/50 backdrop-blur-sm border ${category.color} p-6 rounded-lg hover:bg-card/80 transition-all duration-300 group`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white/5 rounded-md group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h4 className="font-orbitron font-bold text-lg">{category.title}</h4>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div className="flex justify-between mb-1">
                      <span className="font-rajdhani font-medium text-muted-foreground">{skill.name}</span>
                      <span className="font-mono text-xs text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-primary/70 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Tech Stack Icons Strip */}
        <div className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             <SiArduino size={40} className="hover:text-[#00979D] transition-colors" />
             <SiPython size={40} className="hover:text-[#3776AB] transition-colors" />
             <SiC size={40} className="hover:text-[#A8B9CC] transition-colors" />
             <SiHtml5 size={40} className="hover:text-[#E34F26] transition-colors" />
             <SiCss3 size={40} className="hover:text-[#1572B6] transition-colors" />
             <SiJavascript size={40} className="hover:text-[#F7DF1E] transition-colors" />
        </div>
      </div>
    </section>
  );
}
