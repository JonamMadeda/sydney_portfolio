function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between h-16">
        <a href="#" className="text-navy font-bold text-xl tracking-tight">Sydney.</a>
        <div className="flex gap-8 text-sm font-medium">
          <a href="#about" className="text-navy/70 hover:text-navy transition-colors">About</a>
          <a href="#projects" className="text-navy/70 hover:text-navy transition-colors">Projects</a>
          <a href="#contact" className="text-navy/70 hover:text-navy transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 sm:px-8 lg:px-12 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
          Hi, I'm Sydney.
          <br />
          I build on the cloud.
        </h1>
        <p className="text-muted text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Cloud engineering focused on AWS. Currently pursuing the AWS Cloud Practitioner certification.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects" className="inline-block bg-navy text-white px-8 py-3.5 rounded-lg font-semibold text-sm hover:bg-navy-light transition-colors">
            View My Work
          </a>
          <a href="#contact" className="inline-block border-2 border-navy text-navy px-8 py-3.5 rounded-lg font-semibold text-sm hover:bg-navy hover:text-white transition-colors">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}

const projects = [
  {
    title: "Serverless File Processor",
    type: "Cloud Application",
    description: "An AWS Lambda-based pipeline that automatically processes and transforms files uploaded to S3 buckets.",
  },
  {
    title: "Cloud Cost Dashboard",
    type: "Cloud Application",
    description: "A real-time dashboard for tracking AWS spending, usage trends, and cost optimization recommendations.",
  },
  {
    title: "Infrastructure as Code Lab",
    type: "Cloud Engineering",
    description: "A collection of CloudFormation and CDK templates for provisioning repeatable, secure AWS environments.",
  },
];

function ProjectCard({ title, type, description }) {
  return (
    <div className="bg-card-bg rounded-xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <span className="text-xs font-semibold text-navy/60 uppercase tracking-wider mb-2">{type}</span>
      <h3 className="text-xl font-bold text-navy mb-3">{title}</h3>
      <p className="text-muted text-sm leading-relaxed mb-6 flex-1">{description}</p>
      <a href="#" className="text-navy font-semibold text-sm hover:opacity-70 transition-opacity inline-flex items-center gap-1">
        Case Study →
      </a>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 px-6 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-12">Featured Applications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 text-left">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

const skills = [
  "AWS", "Cloud Architecture", "EC2", "S3",
  "Lambda", "Cloud Engineering", "Infrastructure", "Linux"
];

function About() {
  return (
    <section id="about" className="py-24 sm:py-32 px-6 sm:px-8 lg:px-12 bg-gray-50/50">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-8">About & Skills</h2>
        <p className="text-muted text-base sm:text-lg leading-relaxed mb-10">
          I'm a cloud engineer working primarily with AWS — architecting, deploying, and managing
          cloud infrastructure. I'm currently studying for the AWS Cloud Practitioner certification
          to deepen my understanding of cloud concepts, security, pricing, and core AWS services.
          I bring a builder's mindset and a strong foundation in software development to every
          cloud project I take on.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          {skills.map((skill) => (
            <span key={skill} className="bg-tag-bg text-navy text-sm font-medium px-4 py-2 rounded-full">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="py-24 px-6 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-6">Let's work together.</h2>
        <p className="text-muted text-lg mb-8">
          <a href="mailto:me@syd.com" className="text-navy font-semibold hover:underline">me@syd.com</a>
        </p>
        <div className="flex justify-center gap-8 mb-16">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-navy font-medium hover:opacity-70 transition-opacity">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-navy font-medium hover:opacity-70 transition-opacity">LinkedIn</a>
        </div>
        <p className="text-muted text-sm border-t border-gray-100 pt-8">&copy; 2026 Sydney. All rights reserved.</p>
      </div>
    </footer>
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
