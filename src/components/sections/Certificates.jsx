import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { certificatesData } from '../../data/certificates';
import { HiCheckBadge, HiCalendar } from 'react-icons/hi2';
import { TbExternalLink } from 'react-icons/tb';

const Certificates = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="certificates" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Certifications & <span className="gradient-text">Credentials</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-violet-600 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Professional certifications validating my expertise in various technologies
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificatesData.map((cert) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              className="glass-card overflow-hidden glow-effect group"
              whileHover={{ y: -10 }}
            >
              {/* Certificate Image/Logo */}
              <div className="relative h-40 overflow-hidden bg-gradient-to-br from-blue-600/20 to-violet-600/20">
                <img
                  src={cert.logo}
                  alt={cert.issuer}
                  className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <HiCheckBadge className="text-blue-400 w-16 h-16 drop-shadow-lg" />
                </div>
              </div>

              {/* Certificate Info */}
              <div className="p-6 space-y-4">
                {/* Title */}
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-blue-400 font-semibold text-sm">
                  {cert.issuer}
                </p>

                {/* Issue Date */}
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <HiCalendar size={16} />
                  <span>Issued {cert.issueDate}</span>
                </div>

                {/* Credential ID */}
                <div className="pt-2 border-t border-white/10">
                  <p className="text-xs text-gray-500 mb-1">Credential ID</p>
                  <p className="text-xs font-mono text-gray-400">{cert.credentialId}</p>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {cert.skills.slice(0, 3).map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                  {cert.skills.length > 3 && (
                    <span className="px-2 py-1 text-xs text-gray-400">
                      +{cert.skills.length - 3}
                    </span>
                  )}
                </div>

                {/* Verify Button */}
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/50 rounded-lg text-sm text-gray-300 hover:text-white transition-all duration-300 group/btn"
                >
                  <TbExternalLink size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  Verify Credential
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Summary */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { label: 'Total Certifications', value: certificatesData.length },
            { label: 'Cloud Platforms', value: '3+' },
            { label: 'Continuous Learning', value: 'Always' },
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-card p-6 text-center"
            >
              <div className="text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Certificates;
