import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  // Animation variants for links
  const linkVariants = {
    hover: { scale: 1.2, color: "#22d3ee", transition: { duration: 0.3 } },
  };

  // Social links with placeholders (replace with your real links)
  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/Prathamesh318",
      icon: <FaGithub size={24} />,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/prathamesh-veer-ab25b2229/",
      icon: <FaLinkedin size={24} />,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/_prathamesh31/",
      icon: <FaInstagram size={24} />,
    },
    {
      name: "Email",
      href: "mailto:prathamv31.08@gmail.com",
      icon: <FaEnvelope size={24} />,
    },
  ];

  return (
    <footer className="bg-gray-900/95 backdrop-blur-md py-12 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Branding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
              Prathamesh
            </h2>
            <p className="mt-2 text-sm">
              Creative Developer Crafting Digital Experiences
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center md:justify-center space-x-6"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={linkVariants}
                whileHover="hover"
                className="text-gray-400 hover:text-cyan-400"
                title={link.name}
              >
                {link.icon}
              </motion.a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center md:text-right"
          >
            <p className="text-sm">
              © 2025 Prathamesh. All rights reserved.
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Designed with <span className="text-cyan-400">♥</span> in React
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;