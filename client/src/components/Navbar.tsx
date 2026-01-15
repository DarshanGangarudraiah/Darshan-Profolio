import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Linkedin, Github } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-primary/20" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold font-orbitron text-primary tracking-wider">
          DARSHAN<span className="text-white">.G</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-foreground/80 hover:text-primary transition-colors font-rajdhani font-medium text-lg uppercase tracking-wide"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://drive.google.com/drive/folders/1ja3SytJEiQcJlIB7TQVglhpIZuXqZ5lX?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-primary text-primary hover:bg-primary hover:text-background transition-all font-rajdhani font-bold uppercase text-sm tracking-widest rounded-sm"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-primary/20 overflow-hidden"
          >
            <div className="flex flex-col items-center py-8 space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl text-foreground hover:text-primary font-rajdhani font-medium"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex gap-4 pb-2">
                <a href="https://www.linkedin.com/in/darshan-g-86ab54260" target="_blank" rel="noopener noreferrer" className="p-3 border border-white/10 rounded-full text-primary hover:bg-primary/10">
                  <Linkedin size={20} />
                </a>
                <a href="https://github.com/DarshanGangarudraiah" target="_blank" rel="noopener noreferrer" className="p-3 border border-white/10 rounded-full text-primary hover:bg-primary/10">
                  <Github size={20} />
                </a>
              </div>
              <a
                href="https://drive.google.com/drive/folders/1ja3SytJEiQcJlIB7TQVglhpIZuXqZ5lX?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-background transition-all font-rajdhani font-bold uppercase tracking-widest"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
