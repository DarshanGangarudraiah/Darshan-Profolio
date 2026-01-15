import { motion } from "framer-motion";
import { Zap, Cpu, Code, Users, Radio, Cog, Terminal, Layout, Layers, Target, Briefcase } from "lucide-react";
import { SiPython, SiC, SiHtml5, SiCss3, SiJavascript, SiArduino } from "react-icons/si";

export default function Skills() {
  const skillCategories = [
    {
      title: "Core Electrical",
      icon: <Zap className="text-yellow-400" size={32} />,
      skills: [
        { name: "Circuit Analysis", icon: <Radio size={16} /> },
        { name: "Power Transmission", icon: <Zap size={16} /> },
        { name: "Electrical Drives", icon: <Cog size={16} /> },
        { name: "Power Electronics", icon: <Cpu size={16} /> },
      ],
      color: "border-yellow-400/50",
    },
    {
      title: "Embedded & IoT",
      icon: <Cpu className="text-blue-400" size={32} />,
      skills: [
        { name: "Arduino UNO", icon: <SiArduino size={16} /> },
        { name: "ESP8266 / NodeMCU", icon: <Radio size={16} /> },
        { name: "GSM Modules", icon: <Radio size={16} /> },
        { name: "Signal Transmission", icon: <Zap size={16} /> },
      ],
      color: "border-blue-400/50",
    },
    {
      title: "Programming & Web",
      icon: <Code className="text-green-400" size={32} />,
      skills: [
        { name: "Python", icon: <SiPython size={16} /> },
        { name: "C Programming", icon: <SiC size={16} /> },
        { name: "HTML5 / CSS3", icon: <Layout size={16} /> },
        { name: "JavaScript", icon: <SiJavascript size={16} /> },
      ],
      color: "border-green-400/50",
    },
    {
      title: "Management",
      icon: <Users className="text-purple-400" size={32} />,
      skills: [
        { name: "Agile Methodology", icon: <Target size={16} /> },
        { name: "Project Management", icon: <Briefcase size={16} /> },
        { name: "Team Leadership", icon: <Users size={16} /> },
        { name: "Stakeholder Mgmt", icon: <Layers size={16} /> },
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

              <div className="flex flex-col gap-3">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-3 p-2 rounded-md bg-white/5 border border-transparent hover:border-primary/30 transition-all group/skill">
                    <div className="text-primary opacity-70 group-hover/skill:opacity-100 transition-opacity">
                      {skill.icon}
                    </div>
                    <span className="font-rajdhani font-medium text-muted-foreground group-hover/skill:text-white transition-colors">
                      {skill.name}
                    </span>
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

