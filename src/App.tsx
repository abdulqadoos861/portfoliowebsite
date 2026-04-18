/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  ExternalLink, 
  Code2, 
  Database, 
  Layout, 
  Briefcase, 
  GraduationCap, 
  Award, 
  ChevronRight, 
  Send,
  Download,
  Terminal,
  Cpu,
  BarChart3,
  Search,
  BookOpen,
  Menu,
  X,
  Phone
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).tagName === 'A' || (e.target as HTMLElement).tagName === 'BUTTON' || (e.target as HTMLElement).closest('button')) {
        setIsHovering(true);
      }
    };
    const handleMouseOut = () => setIsHovering(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-50 rounded-full border border-primary-cyan flex items-center justify-center mix-blend-difference hidden md:flex shadow-[0_0_15px_rgba(6,182,212,0.6)]"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering ? 'rgba(6,182,212,0.1)' : 'transparent'
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.4 }}
    >
      <div className="w-1.5 h-1.5 bg-primary-cyan rounded-full shadow-[0_0_5px_white]" />
    </motion.div>
  );
};

const Typewriter = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const text = texts[index % texts.length];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(text.slice(0, displayText.length + 1));
        if (displayText.length === text.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(text.slice(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setIndex(index + 1);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, index, texts]);

  return <span className="text-primary-cyan min-h-[1.5em]">{displayText}</span>;
};

const StatCounter = ({ value, label, prefix = "" }: { value: number | string, label: string, prefix?: string }) => (
  <motion.div 
    className="flex flex-col items-center justify-center p-6 bg-white/[0.03] border border-border-cyan rounded-xl glow-cyan"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    <div className="text-3xl font-extrabold text-primary-cyan mb-1">
      {prefix}{value}
    </div>
    <div className="text-[0.65rem] text-text-dim uppercase tracking-[0.15em] font-bold">{label}</div>
  </motion.div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['about', 'skills', 'projects', 'experience', 'contact'];
    const observers = sections.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(id);
        });
      }, { threshold: 0.5 });
      
      observer.observe(el);
      return observer;
    });

    return () => observers.forEach(o => o?.disconnect());
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-40 transition-all duration-300",
      isScrolled ? "py-4 glass border-b border-white/10" : "py-8"
    )}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <span className="text-lg md:text-xl font-extrabold tracking-tighter bg-gradient-to-r from-primary-cyan to-accent-purple bg-clip-text text-transparent uppercase">
            Abdul Qadoos Bhatti
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={cn(
                "text-[0.9rem] font-medium transition-all duration-300",
                activeSection === link.id ? "text-primary-cyan" : "text-text-dim hover:text-white"
              )}
            >
              {link.name}
            </a>
          ))}
          <button className="px-6 py-2.5 rounded-lg border border-border-cyan text-white text-[0.9rem] font-semibold hover:bg-primary-cyan/10 transition-all shadow-sm">
            Download CV
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={cn(
          "fixed inset-0 bg-dark-bg/95 pt-24 px-6 md:hidden z-[-1]",
          mobileMenuOpen ? "block" : "hidden"
        )}
        initial={{ opacity: 0, x: '100%' }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0, x: mobileMenuOpen ? 0 : '100%' }}
      >
        <div className="flex flex-col gap-8 text-center text-2xl font-display">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-400 hover:text-primary-cyan"
            >
              {link.name}
            </a>
          ))}
          <button className="px-8 py-4 rounded-full border border-primary-cyan text-primary-cyan text-lg">
            Download CV
          </button>
        </div>
      </motion.div>
    </nav>
  );
};

// --- Sections ---

const HeroSection = () => {
  return (
    <section className="min-h-screen pt-32 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none grid-overlay" />
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="container mx-auto px-6 z-10 grid md:grid-cols-[1fr_340px] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1 rounded-full bg-primary-cyan/10 border border-border-cyan text-primary-cyan text-[0.75rem] font-bold uppercase tracking-wider mb-6">
            System Active &bull; Data Ready
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 leading-tight">
            Hi, I'm <br />
            <span className="text-primary-cyan">
              Abdul Qadoos Bhatti
            </span>
          </h1>
          <div className="text-2xl md:text-3xl font-medium text-gray-300 mb-8 min-h-[1.5em]">
            I am a <Typewriter texts={[
              "Backend Development",
              "Node.js Developer",
              "Computer Science Teacher",
              "Power BI Developer",
              "Data Analyst",
              "Problem Solver"
            ]} />
          </div>
          <p className="text-text-dim text-lg mb-10 max-w-xl">
            Power BI Developer & Data Analyst dedicated to transforming raw data into meaningful insights. 
            Specialize in Python automation, backend architecture with Node.js, and guiding future tech innovators.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-3.5 bg-primary-cyan text-black font-bold rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.02] transition-transform">
              View My Work
            </a>
            <button className="px-8 py-3.5 glass font-bold rounded-lg hover:border-primary-cyan hover:scale-[1.02] transition-all group flex items-center gap-2">
              <Download size={20} className="group-hover:translate-y-1 transition-transform" />
              Download CV
            </button>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center md:items-center relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Dashboard Sidebar-style column */}
          <div className="flex flex-col gap-6 w-full">
            <div className="glass p-8 rounded-2xl flex flex-col items-center justify-center relative min-h-[260px] bg-gradient-to-b from-accent-purple/5 to-transparent">
              <div className="absolute w-44 h-44 border border-dashed border-primary-cyan/40 rounded-full animate-[spin_20s_linear_infinite] opacity-40" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(60deg)' }} />
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-cyan to-accent-purple p-1 shadow-[0_0_30px_rgba(6,182,212,0.4)]">
                <div className="w-full h-full rounded-full bg-[#1a1a2e] flex items-center justify-center text-primary-cyan font-extrabold text-2xl">
                  AQB
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass p-5 rounded-xl text-center">
                <span className="block text-2xl font-extrabold text-primary-cyan">3.89</span>
                <span className="text-[0.7rem] text-text-dim uppercase tracking-wider font-bold">CGPA (GCUF)</span>
              </div>
              <div className="glass p-5 rounded-xl text-center">
                <span className="block text-2xl font-extrabold text-primary-cyan">2+</span>
                <span className="text-[0.7rem] text-text-dim uppercase tracking-wider font-bold">Yrs Exp</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary-cyan to-transparent" />
      </motion.div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 before:content-[''] before:w-2 before:h-2 before:bg-primary-cyan before:rounded-sm">
              About Me
            </h2>
            <div className="space-y-6 text-text-dim text-[1rem] leading-relaxed">
              <p>
                I'm <span className="text-white font-semibold">Abdul Qadoos Bhatti</span> from Clifton, Karachi — a dedicated 
                backend and Node.js developer, data analyst, and passionate computer science teacher.
              </p>
              <p>
                Currently completing my <span className="text-primary-cyan font-medium">BS in Computer Science</span> at GCU Faisalabad 
                with an exceptional <span className="text-white font-bold">CGPA of 3.89</span>. 
              </p>
              <p>
                Beyond code, I specialize in full-stack backend systems using Node.js, Data Analysis with Power BI and Python, and technical mentoring.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
              <StatCounter value={3.89} label="CGPA (GCUF)" />
              <StatCounter value={2} label="Yrs Exp" prefix='+' />
              <StatCounter value={15} label="Projects" prefix='+' />
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/[0.03] border border-border-cyan p-8 rounded-xl transition-all group">
              <h3 className="text-[0.8rem] font-bold text-text-dim uppercase tracking-wider mb-6 flex items-center gap-2 before:content-[''] before:w-2 before:h-2 before:bg-primary-cyan before:rounded-sm">
                System Identifiers
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-text-dim text-sm">UID</span>
                  <span className="text-white text-sm font-mono">AQB.861</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-text-dim text-sm">Auth</span>
                  <a href="mailto:abdulqadoosbhatti861@gmail.com" className="text-primary-cyan text-sm hover:underline">abdulqadoosbhatti861@gmail.com</a>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-text-dim text-sm">Network</span>
                  <a href="https://linkedin.com/in/abdulqadoosbhattii" className="text-primary-cyan text-sm hover:underline">abdulqadoosbhattii</a>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-text-dim text-sm">Region</span>
                  <span className="text-white text-sm">Clifton, Karachi</span>
                </li>
              </ul>
            </div>

            <div className="relative p-1 rounded-3xl bg-gradient-to-br from-primary-cyan/20 to-accent-purple/20">
              <div className="glass p-8 rounded-[1.4rem] h-full flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-primary-cyan/10 flex items-center justify-center text-primary-cyan">
                  <Cpu size={32} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Always Learning</h4>
                  <p className="text-sm text-gray-400">Deep diving into Machine Learning and Advanced Data Architectures.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SkillsSection = () => {
  const categories = [
    {
      title: "Data & Analytics",
      icon: <BarChart3 className="text-primary-cyan" />,
      skills: ["Power BI", "Pandas", "Matplotlib", "Seaborn", "MySQL", "Excel"]
    },
    {
      title: "Backend Development",
      icon: <Database className="text-accent-purple" />,
      skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Auth0"]
    },
    {
      title: "Programming",
      icon: <Terminal className="text-cyan-400" />,
      skills: ["Python", "JavaScript", "C++", "SQL", "HTML/CSS"]
    },
    {
      title: "Tools & Extras",
      icon: <Search className="text-blue-400" />,
      skills: ["Git", "GitHub", "VS Code", "Postman", "Tkinter"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-dark-bg/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl font-bold mb-4 flex justify-center items-center gap-3 before:content-[''] before:w-2 before:h-2 before:bg-primary-cyan before:rounded-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Technical Stack
          </motion.h2>
          <p className="text-text-dim text-[0.8rem] uppercase tracking-[0.2em] font-bold">
            Data Architecture & Analytics Toolkit
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              className="bg-white/[0.03] border border-border-cyan p-8 rounded-xl transition-all group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="text-[0.8rem] font-bold text-text-dim uppercase tracking-wider mb-6 flex items-center gap-2 before:content-[''] before:w-2 before:h-2 before:bg-primary-cyan before:rounded-sm">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(skill => (
                  <span key={skill} className="px-3 py-1.5 text-[0.75rem] font-semibold rounded-md bg-white/[0.05] border border-white/10 text-text-dim hover:border-primary-cyan hover:text-white transition-all cursor-default group-hover:bg-white/[0.08]">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  const [filter, setFilter] = useState('All');
  
  const projects = [
    {
      title: "Library Management System",
      desc: "A full-featured desktop app built with Python and MySQL, integrating Tkinter GUI with database management.",
      category: "Python",
      tags: ["Python", "MySQL", "Tkinter"],
      img: "https://picsum.photos/seed/library/600/400"
    },
    {
      title: "Sales Analytics Dashboard",
      desc: "Interactive Power BI dashboard for a retail vendor, visualizing KPIs, revenue trends, and region performance.",
      category: "Data",
      tags: ["Power BI", "Data Analysis", "DAX"],
      img: "https://picsum.photos/seed/dashboard/600/400"
    },
    {
      title: "E-comm Backend API",
      desc: "Robust RESTful API for an online store with JWT authentication, product management, and cart logic.",
      category: "Backend",
      tags: ["Node.js", "Express", "MongoDB"],
      img: "https://picsum.photos/seed/api/600/400"
    },
    {
      title: "Weather Insight App",
      desc: "Python application that fetches real-time weather data and visualizes local climate trends.",
      category: "Python",
      tags: ["Python", "API", "Matplotlib"],
      img: "https://picsum.photos/seed/weather/600/400"
    }
  ];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3 before:content-[''] before:w-2 before:h-2 before:bg-primary-cyan before:rounded-sm">
              Featured Projects
            </h2>
            <p className="text-text-dim text-sm uppercase tracking-widest font-bold">Data visualization & Python automation</p>
          </div>
          
          <div className="flex gap-2 bg-white/[0.03] border border-border-cyan p-1 rounded-lg">
            {['All', 'Python', 'Data', 'Backend'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-5 py-2 rounded-md text-[0.8rem] font-bold transition-all uppercase tracking-wider",
                  filter === f ? "bg-primary-cyan text-black shadow-[0_0_15px_rgba(6,182,212,0.3)]" : "text-text-dim hover:text-white"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          className="flex overflow-x-auto gap-8 pb-8 snap-x snap-mandatory hide-scrollbar"
          layout
        >
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.title}
              className="group relative min-w-[320px] md:min-w-[450px] h-[400px] snap-center rounded-3xl overflow-hidden glass border-white/5 hover:border-primary-cyan/50 transition-colors shrink-0"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <img 
                src={project.img} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent p-10 flex flex-col justify-end transition-transform">
                <div className="space-y-4">
                  <div className="flex gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-wider bg-primary-cyan/20 text-primary-cyan px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-display font-bold">{project.title}</h3>
                  <p className="text-gray-300 text-sm line-clamp-3">{project.desc}</p>
                  <p className="text-gray-300 text-[0.75rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
                    * Interactive demonstration and repository analysis details available. Click for more info.
                  </p>
                  <div className="pt-4 flex gap-4">
                    <button className="flex items-center gap-2 text-sm font-bold text-primary-cyan group/btn">
                      Check Details <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                    <a href="#" className="p-2 rounded-full glass hover:text-primary-cyan transition-colors">
                      <Github size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};



const ExperienceSection = () => {
  const experiences = [
    {
      title: "BS Computer Science",
      org: "Government College University Faisalabad",
      date: "Nov 2021 – Aug 2025",
      desc: "Focused on core CS fundamentals. Maintaining a 3.89 CGPA.",
      icon: <GraduationCap />,
      type: "education"
    },
    {
      title: "Lecturer in Computer Science",
      org: "Insight Science Academy Jhang",
      date: "Feb 2023 – Feb 2025",
      desc: "Taught Python, C++, and database management. Mentored 100+ students.",
      icon: <Briefcase />,
      type: "work"
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-16 text-center flex justify-center items-center gap-3 before:content-[''] before:w-2 before:h-2 before:bg-primary-cyan before:rounded-sm">
          Professional Timeline
        </h2>

        <div className="max-w-4xl mx-auto relative pl-8 border-l border-border-cyan">
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.title}
                className="relative"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-sm bg-primary-cyan shadow-[0_0_10px_rgba(6,182,212,0.5)] z-10" />
                <div className="bg-white/[0.03] border border-border-cyan p-8 rounded-xl hover:bg-white/[0.05] transition-all">
                  <span className="text-[0.7rem] font-bold text-primary-cyan uppercase tracking-widest mb-2 block">
                    {exp.date}
                  </span>
                  <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                  <p className="text-text-dim text-sm font-medium mb-4">{exp.org}</p>
                  <p className="text-text-dim text-sm leading-relaxed">{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CertificationsSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-16 text-center flex justify-center items-center gap-3 before:content-[''] before:w-2 before:h-2 before:bg-primary-cyan before:rounded-sm">
          Certifications
        </h2>
        <div className="flex justify-center">
          <motion.div 
            className="bg-white/[0.03] border border-border-cyan p-8 rounded-xl flex items-center gap-6 max-w-md shadow-[0_0_30px_rgba(6,182,212,0.15)] group hover:scale-[1.02] transition-transform"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="w-14 h-14 rounded-lg bg-primary-cyan/10 flex items-center justify-center text-primary-cyan group-hover:bg-primary-cyan group-hover:text-black transition-colors">
              <Award size={32} />
            </div>
            <div>
              <h3 className="text-lg font-bold">IoT for Everyone</h3>
              <p className="text-sm text-text-dim">Professional certification in Internet of Things fundamentals and data flow.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};


const ServicesSection = () => {
  const services = [
    { title: "Data Analysis", icon: <BarChart3 />, desc: "Transforming raw datasets into strategic insights with Python & SQL." },
    { title: "Power BI Dashboards", icon: <Layout />, desc: "Stunning interactive visualizations that tell a compelling story." },
    { title: "Python Dev", icon: <Code2 />, desc: "Custom automation scripts, desktop apps (Tkinter), and data pipelines." },
    { title: "Backend Systems", icon: <Terminal />, desc: "Fast, secure server-side logic using Node.js and RESTful architecture." },
    { title: "Database Design", icon: <Database />, desc: "Optimized relational (MySQL) and NoSQL (MongoDB) schemas." },
    { title: "Technical Mentoring", icon: <Search />, desc: "Guiding students through CS fundamentals and project-based learning." }
  ];

  return (
    <section className="py-24 bg-dark-bg/30">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-16 text-center flex justify-center items-center gap-3 before:content-[''] before:w-2 before:h-2 before:bg-primary-cyan before:rounded-sm">
          Core Capabilities
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, idx) => (
            <motion.div
              key={s.title}
              className="bg-white/[0.03] border border-border-cyan p-8 rounded-xl group hover:glow-cyan transition-all duration-500"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-primary-cyan mb-6 group-hover:bg-primary-cyan transition-all group-hover:text-dark-bg">
                {s.icon}
              </div>
              <h3 className="text-[0.9rem] font-bold text-white uppercase tracking-wider mb-4">{s.title}</h3>
              <p className="text-text-dim text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-dark-bg/60">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 before:content-[''] before:w-2 before:h-2 before:bg-primary-cyan before:rounded-sm">
              Contact Interface
            </h2>
            <p className="text-text-dim mb-12 text-[1rem] leading-relaxed max-w-lg">
              System is ready for new data inputs. Reach out for consultations, collaborations, or technical inquiries.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-lg bg-white/[0.03] border border-border-cyan flex items-center justify-center text-primary-cyan group-hover:bg-primary-cyan group-hover:text-black transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[0.65rem] text-text-dim uppercase tracking-widest font-bold mb-1">Email Endpoint</p>
                  <a href="mailto:abdulqadoosbhatti861@gmail.com" className="text-lg font-bold hover:text-primary-cyan transition-colors">abdulqadoosbhatti861@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-lg bg-white/[0.03] border border-border-cyan flex items-center justify-center text-accent-purple group-hover:bg-accent-purple group-hover:text-black transition-all">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-[0.65rem] text-text-dim uppercase tracking-widest font-bold mb-1">LinkedIn ID</p>
                  <a href="https://linkedin.com/in/abdulqadoosbhattii" className="text-lg font-bold hover:text-accent-purple transition-colors">abdulqadoosbhattii</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-lg bg-white/[0.03] border border-border-cyan flex items-center justify-center text-blue-400 group-hover:bg-blue-400 group-hover:text-black transition-all">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[0.65rem] text-text-dim uppercase tracking-widest font-bold mb-1">Comms Node</p>
                  <p className="text-lg font-bold">+92 345 4799405</p>
                </div>
              </div>
            </div>
          </div>

          <motion.form 
            className="bg-white/[0.03] border border-border-cyan p-10 rounded-xl space-y-6"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[0.7rem] font-bold text-text-dim uppercase tracking-widest px-1">Full Name</label>
                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg px-5 py-4 focus:outline-none focus:border-primary-cyan transition-colors text-sm" placeholder="Abdul Qadoos Bhatti" />
              </div>
              <div className="space-y-2">
                <label className="text-[0.7rem] font-bold text-text-dim uppercase tracking-widest px-1">Email Endpoint</label>
                <input type="email" className="w-full bg-black/40 border border-white/10 rounded-lg px-5 py-4 focus:outline-none focus:border-primary-cyan transition-colors text-sm" placeholder="abdulqadoosbhatti861@gmail.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[0.7rem] font-bold text-text-dim uppercase tracking-widest px-1">Message Body</label>
              <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-lg px-5 py-4 focus:outline-none focus:border-primary-cyan transition-colors resize-none text-sm" placeholder="How can I help you?"></textarea>
            </div>
            <button className="w-full py-4 bg-primary-cyan text-black font-bold rounded-lg flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.01] transition-all">
              Execute Transmission <Send size={20} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 border-t border-border-cyan">
    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-4">
        <span className="text-lg md:text-xl font-extrabold tracking-tighter bg-gradient-to-r from-primary-cyan to-accent-purple bg-clip-text text-transparent uppercase">
          Abdul Qadoos Bhatti
        </span>
        <div className="text-[0.75rem] text-text-dim font-medium ml-4">
          © 2026 Abdul Qadoos Bhatti. System Version 2.0
        </div>
      </div>
      
      <div className="flex gap-4">
        <a href="https://github.com/abdulqadoos861" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/[0.03] border border-border-cyan flex items-center justify-center text-text-dim hover:text-primary-cyan hover:border-primary-cyan transition-all">
          <Github size={18} />
        </a>
        <a href="https://www.linkedin.com/in/abdulqadoosbhattii/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/[0.03] border border-border-cyan flex items-center justify-center text-text-dim hover:text-primary-cyan hover:border-primary-cyan transition-all">
          <Linkedin size={18} />
        </a>
        <a href="mailto:abdulqadoosbhatti861@gmail.com" className="w-10 h-10 rounded-lg bg-white/[0.03] border border-border-cyan flex items-center justify-center text-text-dim hover:text-primary-cyan hover:border-primary-cyan transition-all">
          <Mail size={18} />
        </a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="bg-dark-bg text-white selection:bg-primary-cyan selection:text-dark-bg">
      <CustomCursor />
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-primary-cyan z-50 origin-left" style={{ scaleX }} />
      
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <CertificationsSection />
      <ServicesSection />
      
      <section className="py-24 bg-dark-bg">
        <div className="container mx-auto px-6">
          <div className="bg-white/[0.03] border border-border-cyan p-12 rounded-xl flex flex-col md:flex-row items-center justify-between gap-12 bg-gradient-to-br from-primary-cyan/10 to-accent-purple/10">
            <div className="space-y-4 text-center md:text-left">
              <h2 className="text-3xl font-bold flex items-center gap-3 before:content-[''] before:w-2 before:h-2 before:bg-primary-cyan before:rounded-sm">Initialize Project?</h2>
              <p className="text-text-dim uppercase tracking-widest text-[0.8rem] font-bold">Data visualization & Python automation available</p>
            </div>
            <a href="#contact" className="px-12 py-4 bg-primary-cyan text-black font-bold rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-105 transition-transform">
              Contact Command
            </a>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
