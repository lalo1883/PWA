import React from 'react';
import { Mail, Github, Linkedin, ChevronDown, ArrowRight } from 'lucide-react';
import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';

function App() {
  const projects = [
    {
      title: 'Panzon To Go',
      description: 'A mobile app for restaurant reviews that features a unique coffee passport, allowing users to track their cafe visits and unlock exclusive promotions.',
      tags: ['React Native', 'Firebase', 'Figma'],
      image: '/Panzon.png',
      link: '#',
    },
    {
      title: 'Fleet',
      description: 'A comprehensive website for a US-based solar panel company, featuring a QR system for employee management and a streamlined CV submission portal.',
      tags: ['Vue.js', 'React', 'Firebase'],
      image: '/Fleet.png',
      link: '#',
    },
    {
      title: 'Rio Travel',
      description: 'A visually engaging landing page for a modern travel agency, designed to inspire adventure and simplify booking.',
      tags: ['React', 'TypeScript', 'Next.js'],
      image: '/RioTravel.png',
      link: '#',
    },
  ];

  const skills = [
    'React Native', 'Firebase', 'Figma', 'Vue.js', 'React', 'TypeScript', 'Next.js'
  ];

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white selection:bg-blue-500/30">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[128px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <h2 className="text-blue-500 font-medium tracking-wide mb-4 animate-fade-in-up">
              Hola, soy
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight animate-fade-in-up delay-100">
              José Eduardo <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                Nuñez Arenas
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-10 leading-relaxed animate-fade-in-up delay-200">
              Software developer focused on creating technology with a human perspective.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
              <a href="#projects" className="btn-primary flex items-center gap-2">
                Ver Proyectos <ArrowRight size={20} />
              </a>
              <a href="#contact" className="btn-secondary">
                Contactar
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">
                People first. <br />
                <span className="text-gray-500">Technology that serves real needs.</span>
              </h2>
              <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                <p>
                  A quick overview of who I am and how I work. A Fusion of Technology and Humanities.
                </p>
                <p>
                  My career is a bridge between code and communication. I believe the best solutions are born from the intersection of precise engineering and a deep understanding of human needs.
                </p>
              </div>

              <div className="mt-12">
                <h3 className="text-white font-medium mb-4">Technologies I work with:</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <span key={skill} className="px-4 py-2 rounded-full bg-white/5 border border-white/5 text-gray-300 text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 flex items-center justify-center relative z-10">
                <img
                  src="/public/profile.jpeg"
                  alt="José Eduardo Nuñez Arenas"
                  className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/20 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/20 rounded-full blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white/5">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Selected Work</h2>
              <p className="text-gray-400 max-w-xl">
                A collection of projects that demonstrate my passion for building high-quality digital experiences.
              </p>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
              View all projects <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <a href="#" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
              View all projects <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b] to-blue-900/10 pointer-events-none" />

        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
            Let's build something <br />
            <span className="text-blue-500">amazing together.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>

          <a
            href="mailto:eduardonunez975@gmail.com"
            className="inline-flex items-center gap-3 text-2xl md:text-3xl font-medium hover:text-blue-400 transition-colors mb-12"
          >
            <Mail className="w-8 h-8" />
            eduardonunez975@gmail.com
          </a>

          <div className="flex justify-center gap-8">
            <a href="#" className="p-4 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white">
              <Github size={24} />
            </a>
            <a href="#" className="p-4 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10">
        <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} José Eduardo Nuñez Arenas. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm">
            Designed & Built with ❤️
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;