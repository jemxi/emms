import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaReact, FaNodeJs, FaPython, FaAws, FaDocker, FaGitAlt } from 'react-icons/fa';
import { SiTypescript, SiMongodb, SiPostgresql, SiTailwindcss } from 'react-icons/si';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const techStack = [
    { icon: FaReact, name: 'React', color: '#61DAFB' },
    { icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
    { icon: FaNodeJs, name: 'Node.js', color: '#339933' },
    { icon: FaPython, name: 'Python', color: '#3776AB' },
    { icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
    { icon: SiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
    { icon: FaAws, name: 'AWS', color: '#FF9900' },
    { icon: FaDocker, name: 'Docker', color: '#2496ED' },
    { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
    { icon: FaGitAlt, name: 'Git', color: '#F05032' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="about" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-violet-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image / Decorative Element */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="relative glass-card p-8 glow-effect">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-violet-500/20 rounded-2xl" />
              <div className="relative space-y-6">
                <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-blue-600 to-violet-600 p-1">
                  <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                    <span className="text-6xl font-display font-bold gradient-text">JM</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">John Emmanuel Menor</h3>
                  <p className="text-blue-400 font-mono">BS Information Technology</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-gray-300 leading-relaxed text-lg">
              I'm a passionate Information Technology student at Our Lady of the Sacred Heart College 
              of Guimba, currently in my final year. I specialize in web development and UI/UX design, 
              with hands-on experience building secure, user-friendly web applications.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              Currently working as an IT Intern and Assistant Team Lead at Hyundai Quezon Avenue, 
              where I provide technical support and assist with system management. I'm also the 
              Public Relations Officer for the Junior Philippine Computer Society, promoting tech 
              events and designing promotional materials.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              My capstone project, WasteWise, is an electronic platform for recycled products built 
              with PHP, MySQL, and modern web technologies. I'm passionate about creating accessible, 
              responsive designs and always eager to learn emerging technologies in AI, ML, and web development.
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {[
                { value: '2026', label: 'Graduating' },
                { value: '10+', label: 'Projects' },
                { value: 'JPCS', label: 'PRO Member' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass-card p-4 text-center"
                >
                  <div className="text-3xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tech Stack */}
        <motion.div variants={itemVariants} className="mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Technologies I <span className="gradient-text">Work With</span>
          </h3>
          <div className="grid grid-cols-5 md:grid-cols-10 gap-6">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                variants={itemVariants}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="p-4 glass-card rounded-xl group-hover:bg-white/10 transition-all duration-300">
                  <tech.icon size={32} style={{ color: tech.color }} />
                </div>
                <span className="text-xs text-gray-400 group-hover:text-white transition-colors">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
