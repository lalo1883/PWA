import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Mail, Phone, MapPin, Linkedin, Github, ExternalLink, Code, Briefcase, GraduationCap, User, Award, ArrowRight, ChevronDown } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'experience', 'education', 'skills', 'projects', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Inicio', icon: User },
    { id: 'about', label: 'Acerca de', icon: User },
    { id: 'experience', label: 'Experiencia', icon: Briefcase },
    { id: 'education', label: 'Educación', icon: GraduationCap },
    { id: 'skills', label: 'Habilidades', icon: Code },
    { id: 'projects', label: 'Proyectos', icon: Award },
    { id: 'contact', label: 'Contacto', icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Navigation Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">JE</span>
              </div>
              <span className="text-xl font-bold text-slate-800">José Eduardo Núñez</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${
                    activeSection === item.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
              <button className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>CV PDF</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t border-slate-200 py-4">
              <div className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg transition-all duration-200 ${
                      activeSection === item.id
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
                <button className="flex items-center space-x-3 w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg font-medium">
                  <Download className="w-5 h-5" />
                  <span>Descargar CV PDF</span>
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
                  José Eduardo
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">
                    Núñez
                  </span>
                </h1>
                <p className="text-xl sm:text-2xl text-slate-600 font-medium">
                  Desarrollador Full Stack & Mobile
                </p>
                <p className="text-lg text-slate-500 leading-relaxed max-w-lg">
                  Apasionado por crear experiencias digitales excepcionales con tecnologías modernas. 
                  Especializado en React, React Native y desarrollo mobile.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 group"
                >
                  <span>Ver Proyectos</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Mail className="w-5 h-5" />
                  <span>Contactar</span>
                </button>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <a href="https://linkedin.com/in/joseeduardonunez/" className="text-slate-400 hover:text-blue-600 transition-colors duration-200">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="https://github.com/lalo1883" className="text-slate-400 hover:text-blue-600 transition-colors duration-200">
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-full max-w-lg mx-auto">
                <div className="aspect-square bg-gradient-to-br from-blue-100 to-teal-100 rounded-3xl p-8 shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-br from-blue-600 to-teal-600 rounded-2xl flex items-center justify-center">
                    <div className="text-white text-6xl font-bold">JEN</div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-500 rounded-full opacity-30 animate-pulse delay-1000"></div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-16">
            <button 
              onClick={() => scrollToSection('about')}
              className="animate-bounce text-slate-400 hover:text-blue-600 transition-colors duration-200"
            >
              <ChevronDown className="w-8 h-8" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Acerca de Mí</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Desarrollador con pasión por la tecnología y la innovación
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed">
                Soy un desarrollador Full Stack con experiencia en el desarrollo de aplicaciones web y móviles. 
                Me especializo en React, React Native, y tecnologías modernas que permiten crear experiencias 
                digitales excepcionales.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Mi enfoque se centra en escribir código limpio, mantenible y escalable, siempre buscando las 
                mejores prácticas y las últimas tendencias en desarrollo de software.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center p-6 bg-blue-50 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600 mb-2">3+</div>
                  <div className="text-slate-600 font-medium">Años de Experiencia</div>
                </div>
                <div className="text-center p-6 bg-teal-50 rounded-xl">
                  <div className="text-3xl font-bold text-teal-600 mb-2">10+</div>
                  <div className="text-slate-600 font-medium">Proyectos Completados</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-50 p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-3">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-slate-700">Email</span>
                </div>
                <p className="text-slate-600">jose.eduardo@email.com</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-3">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-slate-700">Teléfono</span>
                </div>
                <p className="text-slate-600">+52 xxx xxx xxxx</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-3">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-slate-700">Ubicación</span>
                </div>
                <p className="text-slate-600">México</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Experiencia Profesional</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Mi trayectoria profesional en el desarrollo de software
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Desarrollador Full Stack</h3>
                  <p className="text-blue-600 font-semibold mb-2">Empresa Actual</p>
                  <p className="text-slate-500 mb-4">2022 - Presente</p>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    Desarrollo y mantenimiento de aplicaciones web y móviles utilizando React, React Native, 
                    Node.js y bases de datos modernas. Colaboración en equipos ágiles y implementación de 
                    mejores prácticas de desarrollo.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">React</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Node.js</span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">React Native</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-teal-600 to-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Desarrollador Frontend</h3>
                  <p className="text-teal-600 font-semibold mb-2">Empresa Anterior</p>
                  <p className="text-slate-500 mb-4">2020 - 2022</p>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    Desarrollo de interfaces de usuario modernas y responsivas. Implementación de 
                    componentes reutilizables y optimización de rendimiento en aplicaciones web.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">JavaScript</span>
                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">React</span>
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">CSS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Educación y Certificaciones</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Mi formación académica y certificaciones profesionales
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-8 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl flex items-center justify-center mb-6">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Ingeniería en Sistemas</h3>
              <p className="text-blue-600 font-semibold mb-2">Universidad Tecnológica</p>
              <p className="text-slate-500 mb-4">2018 - 2022</p>
              <p className="text-slate-600 leading-relaxed">
                Formación sólida en ciencias de la computación, programación y desarrollo de sistemas.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <h4 className="font-bold text-slate-800 mb-2">Meta React Native</h4>
                <p className="text-sm text-slate-500 mb-2">Coursera • 2024</p>
                <a href="https://coursera.org/share/fc290905e771b39c6f4ccb1859a725f5" className="text-blue-600 hover:text-blue-800 text-sm flex items-center space-x-1">
                  <span>Ver certificado</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <h4 className="font-bold text-slate-800 mb-2">React Native</h4>
                <p className="text-sm text-slate-500 mb-2">Coursera • 2024</p>
                <a href="https://www.coursera.org/account/accomplishments/certificate/PQREDZM7LWB6" className="text-blue-600 hover:text-blue-800 text-sm flex items-center space-x-1">
                  <span>Ver certificado</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <h4 className="font-bold text-slate-800 mb-2">Programming with JavaScript</h4>
                <p className="text-sm text-slate-500 mb-2">Coursera • 2024</p>
                <a href="https://coursera.org/share/e853384367ae93520b18ed377168e1be" className="text-blue-600 hover:text-blue-800 text-sm flex items-center space-x-1">
                  <span>Ver certificado</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <h4 className="font-bold text-slate-800 mb-2">Introduction to Front-End Development</h4>
                <p className="text-sm text-slate-500 mb-2">Coursera • 2024</p>
                <a href="https://coursera.org/share/1b05fdd53b7c20040dd51dcb8e627e85" className="text-blue-600 hover:text-blue-800 text-sm flex items-center space-x-1">
                  <span>Ver certificado</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Habilidades Técnicas</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Tecnologías y herramientas que domino
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mb-6">
                <Code className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Frontend</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">React / React Native</span>
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-18 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">JavaScript / TypeScript</span>
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-16 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">CSS / Tailwind</span>
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-17 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Backend</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Node.js</span>
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-16 h-2 bg-green-600 rounded-full"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Express.js</span>
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-15 h-2 bg-green-600 rounded-full"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Databases</span>
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-14 h-2 bg-green-600 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Herramientas</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Git / GitHub</span>
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-18 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Docker</span>
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-12 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">AWS / Cloud</span>
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-13 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Proyectos Destacados</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Algunos de los proyectos más relevantes en los que he trabajado
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 rounded-2xl hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl flex items-center justify-center mb-4">
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Panzón To Go</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Aplicación móvil para delivery de comida desarrollada con React Native. 
                Incluye sistema de pagos, tracking en tiempo real y interfaz intuitiva.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">React Native</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">Node.js</span>
                </div>
                <a href="https://apps.apple.com/mx/app/panzon-to-go/id6743818965?l=en-GB" className="text-blue-600 hover:text-blue-800">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Nike Clone App</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Clon de la aplicación de Nike desarrollado para demostrar habilidades en React Native. 
                Incluye catálogo de productos y carrito de compras.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-medium">React Native</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">TypeScript</span>
                </div>
                <a href="https://github.com/lalo1883/NikeCloneApp" className="text-purple-600 hover:text-purple-800">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Portfolio Web</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Sitio web personal desarrollado con React y Tailwind CSS. 
                Diseño responsive y optimizado para SEO.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">React</span>
                  <span className="px-2 py-1 bg-teal-100 text-teal-800 rounded text-xs font-medium">Tailwind</span>
                </div>
                <a href="#" className="text-green-600 hover:text-green-800">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">¡Trabajemos Juntos!</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              ¿Tienes un proyecto en mente? Me encantaría conocer más sobre él y ver cómo puedo ayudarte.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Información de Contacto</h3>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Email</h4>
                    <p className="text-slate-600">jose.eduardo@email.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Teléfono</h4>
                    <p className="text-slate-600">+52 xxx xxx xxxx</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Ubicación</h4>
                    <p className="text-slate-600">México</p>
                  </div>
                </div>

                <div className="pt-6">
                  <h4 className="font-semibold text-slate-800 mb-4">Sígueme en redes</h4>
                  <div className="flex space-x-4">
                    <a href="https://linkedin.com/in/joseeduardonunez/" className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-colors duration-200">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="https://github.com/lalo1883" className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-600 hover:text-white transition-colors duration-200">
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Nombre</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    placeholder="Tu nombre"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    placeholder="tu.email@ejemplo.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Mensaje</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    placeholder="Cuéntame sobre tu proyecto..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Mail className="w-5 h-5" />
                  <span>Enviar Mensaje</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">JE</span>
                </div>
                <span className="text-lg font-bold">José Eduardo Núñez</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Desarrollador Full Stack apasionado por crear experiencias digitales excepcionales.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
              <div className="space-y-2">
                {navItems.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <div className="space-y-2">
                <p className="text-slate-400">jose.eduardo@email.com</p>
                <p className="text-slate-400">+52 xxx xxx xxxx</p>
                <p className="text-slate-400">México</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center">
            <p className="text-slate-400">
              © 2024 José Eduardo Núñez. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;