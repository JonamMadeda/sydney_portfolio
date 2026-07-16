import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

function NavBar() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Projects", "Contact"];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between h-16">
        <motion.a
          href="#"
          onClick={() => setOpen(false)}
          whileHover={{ scale: 1.03 }}
          className="text-navy text-xl italic"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Sydney
        </motion.a>
        <div className="hidden sm:flex gap-8 text-sm font-medium">
          {links.map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ scale: 1.05 }}
              className="text-navy/70 hover:text-navy transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-navy after:transition-all hover:after:w-full"
            >
              {item}
            </motion.a>
          ))}
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="sm:hidden flex flex-col items-center justify-center w-10 h-10 rounded-lg hover:bg-tag-bg transition-colors"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
            className="block w-5 h-0.5 bg-navy rounded-full"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block w-5 h-0.5 bg-navy rounded-full mt-1.5"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
            className="block w-5 h-0.5 bg-navy rounded-full mt-1.5"
          />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="sm:hidden overflow-hidden bg-white border-t border-gray-100"
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {links.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-navy/80 hover:text-navy hover:bg-tag-bg rounded-lg px-4 py-3 text-sm font-medium transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 sm:px-8 lg:px-12 pt-28 sm:pt-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-navy/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-gold/5 blur-3xl" />
      </div>
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto text-center"
      >
        <motion.div variants={fadeUp} className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-navy flex items-center justify-center ring-4 ring-gold/30 shadow-lg">
              <span className="text-white text-3xl italic" style={{ fontFamily: "'Playfair Display', serif" }}>S</span>
            </div>
            <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-gold border-4 border-white flex items-center justify-center">
              <motion.span
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2.5 h-2.5 rounded-full bg-white"
              />
            </span>
          </div>
        </motion.div>
        <motion.div
          variants={fadeUp}
          className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-tag-bg border border-gray-100 mb-6 max-w-full"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
          </span>
          <span className="text-navy text-xs font-medium tracking-wide">Open to opportunities</span>
        </motion.div>
        <motion.h1
          variants={fadeUp}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Hi, I'm Sydney.
          <br />
          I build on the cloud.
        </motion.h1>
        <motion.p variants={fadeUp} className="text-muted text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Cloud engineering focused on AWS. Currently pursuing the AWS Cloud Practitioner certification.
        </motion.p>
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block bg-navy text-white px-8 py-3.5 rounded-full font-semibold text-sm shadow-sm hover:bg-navy-light transition-colors"
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, backgroundColor: "#0B192C", color: "#FFFFFF" }}
            whileTap={{ scale: 0.97 }}
            className="inline-block border-2 border-navy text-navy px-8 py-3.5 rounded-full font-semibold text-sm transition-colors"
          >
            Get in Touch
          </motion.a>
        </motion.div>
        <motion.div variants={fadeUp} className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted">
          <span><strong className="text-navy">3+</strong> Years Experience</span>
          <span className="hidden sm:block w-px h-4 bg-gray-200" />
          <span><strong className="text-navy">AWS</strong> Focused</span>
          <span className="hidden sm:block w-px h-4 bg-gray-200" />
          <span><strong className="text-navy">8+</strong> Cloud Skills</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

const projects = [
  {
    title: "Serverless File Processor",
    type: "Cloud Application",
    description: "An AWS Lambda-based pipeline that automatically processes and transforms files uploaded to S3 buckets.",
    icon: (
      <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 9.5a3.5 3.5 0 0 1-.5 8.5H7z" />
    ),
  },
  {
    title: "Cloud Cost Dashboard",
    type: "Cloud Application",
    description: "A real-time dashboard for tracking AWS spending, usage trends, and cost optimization recommendations.",
    icon: (
      <path d="M4 19V5m0 14h16M8 15l3-4 3 3 4-6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Infrastructure as Code Lab",
    type: "Cloud Engineering",
    description: "A collection of CloudFormation and CDK templates for provisioning repeatable, secure AWS environments.",
    icon: (
      <path d="M8 9l-3 3 3 3m8-6l3 3-3 3M13 5l-2 14" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

function ProjectCard({ title, type, description, icon, index }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -6, boxShadow: "0 16px 32px rgba(11,25,44,0.08)" }}
      className="group relative bg-card-bg rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:border-navy/15 transition-all duration-300 flex flex-col overflow-hidden"
    >
      <div className="absolute top-0 left-0 h-1 w-full bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
      <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center mb-5">
        <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          {icon}
        </svg>
      </div>
      <span className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">{type}</span>
      <h3 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
      <p className="text-muted text-sm leading-relaxed mb-6 flex-1">{description}</p>
      <motion.a
        href="#"
        whileHover={{ x: 6, gap: "8px" }}
        className="text-navy font-semibold text-sm inline-flex items-center gap-1"
      >
        Case Study →
      </motion.a>
    </motion.div>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 px-6 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tag-bg border border-gray-100 mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
          </span>
          <span className="text-navy text-xs font-medium tracking-wide">Portfolio</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl font-bold text-navy mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Featured Applications
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 48 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-0.5 bg-gold mx-auto mb-6"
        />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-muted max-w-xl mx-auto mb-12"
        >
          A selection of cloud-native projects showcasing AWS architecture, automation, and cost-aware engineering.
        </motion.p>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 text-left"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.title} index={i} {...project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const skills = [
  "AWS", "Cloud Architecture", "EC2", "S3",
  "Lambda", "Cloud Engineering", "Infrastructure", "Linux",
];

const aboutStats = [
  { value: "3+", label: "Years Experience" },
  { value: "AWS", label: "Cloud Focus" },
  { value: "8+", label: "Skills Mastered" },
];

function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      id="about"
      className="py-24 sm:py-32 px-6 sm:px-8 lg:px-12"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-3 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tag-bg border border-gray-100 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            <span className="text-navy text-xs font-medium tracking-wide">About</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            About & Skills
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-0.5 bg-gold lg:mx-0 mx-auto mb-8"
          />
          <p className="text-muted text-base sm:text-lg leading-relaxed mb-10">
            I'm a cloud engineer working primarily with AWS — architecting, deploying, and managing
            cloud infrastructure. I'm currently studying for the AWS Cloud Practitioner certification
            to deepen my understanding of cloud concepts, security, pricing, and core AWS services.
            I bring a builder's mindset and a strong foundation in software development to every
            cloud project I take on.
          </p>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            {skills.map((skill) => (
              <motion.span
                key={skill}
                variants={fadeUp}
                whileHover={{ scale: 1.05 }}
                className="bg-tag-bg text-navy text-sm font-medium px-4 py-2 rounded-full transition-colors cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <div className="relative rounded-3xl bg-navy p-8 text-center shadow-xl overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gold/20 blur-2xl" />
            <div className="relative">
              <div className="w-20 h-20 mx-auto rounded-full bg-white/10 ring-4 ring-gold/40 flex items-center justify-center mb-4">
                <span className="text-white text-2xl italic" style={{ fontFamily: "'Playfair Display', serif" }}>S</span>
              </div>
              <div className="text-white text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Sydney</div>
              <div className="text-gold text-sm font-medium tracking-wide mb-6">Cloud Engineer</div>
              <div className="flex items-center justify-center divide-x divide-white/15">
                {aboutStats.map((stat) => (
                  <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
                    <div className="text-gold text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{stat.value}</div>
                    <div className="text-white/70 text-[11px] leading-tight mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-7 pt-6 border-t border-white/10 text-left">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/80 text-xs font-medium">AWS Cloud Practitioner</span>
                  <span className="text-gold text-xs font-semibold">In Progress</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "65%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gold"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      id="contact"
      className="relative py-24 px-6 sm:px-8 lg:px-12 border-t border-gray-100 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -top-10 right-10 w-64 h-64 rounded-full bg-navy/5 blur-3xl" />
      </div>
      <div className="max-w-3xl mx-auto">
        <div className="rounded-3xl border border-gray-100 bg-white shadow-sm p-10 sm:p-14 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tag-bg border border-gray-100 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            <span className="text-navy text-xs font-medium tracking-wide">Available for opportunities</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Let's work together.
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-0.5 bg-gold mx-auto mb-6"
          />
          <p className="text-muted text-base sm:text-lg mb-8 max-w-lg mx-auto">
            Have a cloud project in mind or just want to connect? I'd love to hear from you.
          </p>
          <motion.a
            href="mailto:me@syd.com"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-navy text-white px-7 py-3.5 rounded-full font-semibold text-sm shadow-sm hover:bg-navy-light transition-colors mb-10"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            me@syd.com
          </motion.a>
          <div className="flex items-center justify-center gap-3">
            <span className="text-muted text-sm mr-1">Find me on</span>
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, backgroundColor: "#0B192C", color: "#FFFFFF" }}
              aria-label="GitHub"
              className="w-11 h-11 rounded-full border-2 border-navy/15 text-navy flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.39 9.39 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.79-4.58 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.04 10.04 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
              </svg>
            </motion.a>
            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, backgroundColor: "#0B192C", color: "#FFFFFF" }}
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-full border-2 border-navy/15 text-navy flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18.34V9.99H5.67v8.35h2.67zM7 8.82a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1zm11.34 9.52v-4.58c0-2.45-1.31-3.59-3.06-3.59-1.41 0-2.04.78-2.39 1.32v-1.13H10.2c.03.75 0 8.35 0 8.35h2.69v-4.66c0-.24.02-.48.09-.65.19-.48.63-.97 1.36-.97.96 0 1.35.73 1.35 1.8v4.48h2.65z" />
              </svg>
            </motion.a>
          </div>
        </div>
        <p className="text-muted text-sm text-center pt-8">&copy; 2026 Sydney. All rights reserved.</p>
      </div>
    </motion.footer>
  );
}

function App() {
  return (
    <div className="bg-white text-navy">
      <NavBar />
      <Hero />
      <Projects />
      <About />
      <Footer />
    </div>
  );
}

export default App;
