import React from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
// Removed: import { Link } from 'react-scroll'; // This library is not resolvable in the current environment.

// Tailwind CSS is assumed to be available and configured.
// No explicit Tailwind CSS import is needed in React components.

// --- Navbar Component ---
const Navbar = () => {
  const navVariants = {
    hidden: { opacity: 0, y: -50 },
    // Fixed: Changed duration from 0.0 to 0.5 for a smoother animation
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full bg-dark-black bg-opacity-90 z-50 p-4 shadow-lg"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Changed Link to a tag for native scrolling */}
        <a
          href="#home"
          className="text-bright-yellow text-2xl font-bold cursor-pointer hover:scale-105 transition-transform duration-300"
        >
          Akshitha
        </a>
        <div className="space-x-4 sm:space-x-8 flex">
          {['Home', 'About', 'Portfolio', 'Contact'].map((section) => (
            // Changed Link to a tag for native scrolling
            <a
              key={section}
              href={`#${section.toLowerCase()}`}
              className="text-off-white hover:text-bright-yellow text-base sm:text-lg font-medium cursor-pointer"
            >
              {section}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

// --- Home Section Component ---
const Home = () => {
  const textVariants: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
        ease: "easeOut",
      },
    },
  };

  const wordVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  const colorVariants: Variants = {
    colorCycle: {
      color: ["#F5F5F5", "#FFD700"], // White to Yellow
      transition: {
        // Fixed: Added a duration value (e.g., 2)
        duration: 2,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "mirror",
      },
    },
  };

  const name = "Akshitha".split(" ");
  const profession = "UI/UX Designer".split(" ");

  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center bg-dark-black pt-16">
      <div className="p-8 max-w-4xl mx-auto">
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-4 leading-tight"
          variants={textVariants}
          initial="initial"
          animate="animate"
        >
          <motion.span variants={colorVariants} animate="colorCycle">
            {name.map((word, i) => (
              <motion.span key={i} className="inline-block mr-2">
                {word}
              </motion.span>
            ))}
          </motion.span>
        </motion.h1>
        <motion.p
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-8"
          variants={textVariants}
          initial="initial"
          animate="animate"
        >
          {profession.map((word, i) => (
            <motion.span key={i} className="inline-block mr-2">
              {word}
            </motion.span>
          ))}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.8, ease: "easeOut" }}
        >
          {/* Changed Link to a tag for native scrolling */}
          {/* Fixed: Changed bg-blue to bg-bright-yellow to match theme */}
          <a
            href="#portfolio"
            className="bg-bright-yellow text-dark-black px-6 py-3 md:px-8 md:py-4 rounded-full text-lg md:text-xl font-bold hover:bg-off-white hover:text-dark-black transition-all duration-300 cursor-pointer shadow-lg"
          >
            View Projects
          </a>
        </motion.div>
      </div>
    </section>
  );
};

// --- SkillTile Component ---
const SkillTile = ({ skill }) => {
  return (
    <motion.div
      className="bg-off-white text-dark-black p-4 rounded-lg shadow-md flex items-center justify-center font-semibold text-base sm:text-lg text-center"
      whileHover={{ scale: 1.05, backgroundColor: "#FFD700" }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {skill}
    </motion.div>
  );
};

// --- About Section Component ---
const About = () => {
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const skills = [
    'Figma', 'Sketch', 'Adobe XD', 'Prototyping', 'Wireframing',
    'User Research', 'Interaction Design', 'Design Systems'
  ];

  return (
    <section id="about" className="py-20 bg-dark-black text-off-white">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-center mb-12 text-bright-yellow"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="max-w-3xl mx-auto text-base sm:text-lg leading-relaxed mb-16 text-center"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p variants={itemVariants} className="mb-4">
            Hi, I’m Akshitha Mekala — a passionate UI/UX Designer and Front-End Developer with over 2 years of experience creating meaningful, user-friendly digital experiences.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-4">
            With a strong foundation in React.js and front-end technologies, I blend design thinking with development skills to build interfaces that are not only beautiful but also functional and accessible. I’ve worked on real-world projects like HRMS portals and internal dashboards, where I translated complex user needs into clean, intuitive designs using tools like Figma, Adobe XD, and Tailwind CSS.
          </motion.p>

          <motion.p variants={itemVariants} className="mb-4">
            What sets me apart is my ability to speak both the language of designers and developers. I love crafting seamless user journeys, prototyping thoughtful interactions, and collaborating across teams to bring ideas to life — from wireframes to working code.
            </motion.p>

          <motion.p variants={itemVariants}>
            My expertise spans the entire design process, from initial user research and wireframing to high-fidelity prototyping and design system development. I thrive on collaborating with cross-functional teams to bring innovative ideas to life and create products that truly resonate with users.
          </motion.p>

          <motion.p variants={itemVariants} className="mt-4">
            I’m continuously learning, exploring design systems, usability heuristics, and accessibility best practices. Whether it’s through design research or responsive UI development, my goal is always the same: create human-centered digital experiences that solve real problems and make life easier for users.
            </motion.p>
            
          <motion.p variants={itemVariants} className="mt-4">
            Let’s build something impactful together
            </motion.p>
        </motion.div>

        <motion.h3
          className="text-3xl sm:text-4xl font-bold text-center mb-8 text-bright-yellow"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Skills
        </motion.h3>
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {skills.map((skill, index) => (
            <motion.div key={skill} variants={itemVariants}>
              <SkillTile skill={skill} />
            </motion.div>
          ))}
        </motion.div>

        <motion.h3
          className="text-3xl sm:text-4xl font-bold text-center mb-8 text-bright-yellow"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Education
        </motion.h3>
        <motion.div
          className="max-w-2xl mx-auto text-center text-base sm:text-xl"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p variants={itemVariants} className="mb-2 font-medium">
            UI UX Desinger in Cowrks Pvt Ltd, (2024-Till Now)
          </motion.p>
          <motion.p variants={itemVariants} className="font-medium">
            Bachelors of Engineering in CSE, New Horizon College of Engineering (2024)
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

// --- Portfolio Section Component ---
const Portfolio = () => {
  const projectVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const projects = [
    {
      title: 'Cowrks App',
      // Fixed: Changed to template literal for multiline string
      description: `Cowrks App

Designed and developed the Cowrks App, a secure web application tailored for Cowrks Pvt Ltd, enabling employees and registered users to efficiently book internal meeting rooms and workspaces. The app features a user-friendly interface with seamless navigation, ensuring a streamlined booking experience. Created the UI/UX design using Figma, Adobe XD, and Sketch, focusing on modern aesthetics, accessibility, and responsive design to cater to diverse user needs. Integrated robust authentication mechanisms to restrict access to authorized personnel only, enhancing security and usability.`,
      link: '#', // Placeholder link
      image: 'data:image/png;base64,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' // Changed to placeholder image
    },
    {
      title: 'Peanuts Resto-bar Website',
      // Fixed: Changed to template literal for multiline string
      description: `Peanuts Restobar Website

Designed and developed the website for Peanuts Restobar, creating an engaging and visually appealing online presence to showcase the restaurant's ambiance, menu, and services. Crafted the UI/UX design using Figma, Adobe XD, and Sketch, emphasizing a modern, responsive layout that enhances user experience across devices. Focused on intuitive navigation and aesthetic appeal to attract customers, with seamless integration of features like menu displays, reservation options, and contact forms tailored to the restaurant's branding and customer needs.`,
      link: '#', // https://mockpenutsbar.my.canva.site/
      image: 'data:image/jpeg;base64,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' // Changed to placeholder image
    },
    {
      title: 'Vocals – Music Streaming App (Ongoing Project)',
      description: 'I am currently working on the frontend design of Vocals, a modern music streaming application aimed at delivering a seamless and immersive audio experience for users. Using Figma as the primary tool, I’ve been responsible for crafting intuitive and visually appealing UI components, focusing on user-centric design principles.',
      link: '#', // Placeholder link
      image: 'https://www.creativefabrica.com/wp-content/uploads/2021/09/26/Music-logo-design-creative-modern-Graphics-17868696-2-580x387.jpg'
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-dark-black text-off-white">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-center mb-12 text-bright-yellow"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          My Work
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-off-white text-dark-black p-6 sm:p-8 rounded-lg shadow-xl cursor-pointer overflow-hidden"
              variants={projectVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(255, 215, 0, 0.5)" }} // Yellow shadow on hover
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-md mb-4"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = "https://placehold.co/600x400/FFD700/1a1a1a?text=Image+Error";
                }}
              />
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-bright-yellow">{project.title}</h3>
              <p className="text-base sm:text-lg mb-4">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bright-yellow hover:underline text-base sm:text-lg font-semibold transition-colors duration-300"
              >
                View Project &rarr;
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Contact Section Component ---
const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-dark-black text-off-white text-center">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold mb-8 text-bright-yellow"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Let's Connect!
        </motion.h2>
        <motion.p
          className="text-base sm:text-xl mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          I'm always open to new opportunities and collaborations. Feel free to reach out if you have a project in mind or just want to say hello!
        </motion.p>
        <motion.a
          href="mailto:your.email@example.com" // Replace with your email
          className="bg-bright-yellow text-dark-black px-6 py-3 md:px-8 md:py-4 rounded-full text-lg md:text-xl font-bold hover:bg-off-white hover:text-dark-black transition-all duration-300 cursor-pointer shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Email- gnapika227@gmail.com
        </motion.a>
      </div>
    </section>
  );
};

// --- App Component ---
// This is the main component that renders all sections.
export default function App() {
  return (
    <div className="App bg-dark-black text-off-white min-h-screen">
      {/* Global Tailwind CSS configuration for colors and font */}
      <style>{`
        body {
          background-color: #1a1a1a;
          color: #F5F5F5;
          font-family: 'Inter', sans-serif;
          overflow-x: hidden; /* Prevent horizontal scroll due to animations */
          scroll-behavior: smooth; /* Added for smooth native scrolling */
        }
        /* Custom colors for Tailwind */
        .bg-dark-black { background-color: #1a1a1a; }
        .text-dark-black { color: #1a1a1a; }
        .bg-bright-yellow { background-color: #FFD700; }
        .text-bright-yellow { color: #FFD700; }
        .bg-off-white { background-color: #F5F5F5; }
        .text-off-white { color: #F5F5F5; }
      `}</style>
      <Navbar />
      <Home />
      <About />
      <Portfolio />
      <Contact />
    </div>
  );
}
