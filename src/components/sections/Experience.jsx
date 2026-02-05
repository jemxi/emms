import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { experienceData } from '../../data/experience';
import { HiLocationMarker, HiCalendar, HiBriefcase } from 'react-icons/hi';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  // Type badge colors
  const getTypeBadgeColor = (type) => {
    switch (type) {
      case 'Internship':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Project':
        return 'bg-violet-500/20 text-violet-400 border-violet-500/30';
      case 'Volunteer':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <section id="experience" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-violet-600 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            My professional journey and key accomplishments in software development
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-violet-600 to-transparent" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experienceData.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className={`relative flex items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <motion.div
                    className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 border-4 border-gray-950"
                    whileHover={{ scale: 1.5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  />
                </div>

                {/* Content Card */}
                <div className="ml-20 md:ml-0 md:w-1/2 flex-1">
                  <motion.div
                    className="glass-card p-6 glow-effect hover:bg-white/10 transition-all duration-300"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    {/* Type Badge */}
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTypeBadgeColor(
                          exp.type
                        )}`}
                      >
                        {exp.type}
                      </span>
                      {exp.current && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400 border border-green-500/30 animate-pulse">
                          Current
                        </span>
                      )}
                    </div>

                    {/* Role & Company */}
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                      {exp.role}
                    </h3>
                    <h4 className="text-lg text-blue-400 font-semibold mb-4 flex items-center gap-2">
                      <HiBriefcase size={20} />
                      {exp.company}
                    </h4>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <HiCalendar size={16} />
                        <span>
                          {exp.startDate} - {exp.endDate}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <HiLocationMarker size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-gray-300 text-sm flex gap-2">
                          <span className="text-blue-400 mt-1.5 flex-shrink-0">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-300 hover:bg-white/10 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div variants={itemVariants} className="text-center mt-16">
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2"
          >
            Let's Work Together
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience;
