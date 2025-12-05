import { ChevronDown, Mail, Github, Linkedin } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-700 bg-clip-text text-transparent">
            Ayesha Afifa
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mb-6"></div>
          <p className="text-2xl md:text-3xl text-gray-700 dark:text-gray-200 mb-4">
            AI/ML Engineer & Full-Stack Developer
          </p>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Specializing in Generative AI, Machine Learning, and Modern Web Development
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          <a
            href="mailto:ayesha.afifa0@gmail.com"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-lg"
          >
            <Mail size={20} />
            Get in Touch
          </a>
          <a
            href="/Final Resume_AyeshaAfifa1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all hover:scale-105 bg-white dark:bg-slate-800"
          >
            View Resume
          </a>
        </div>

        <div className="flex justify-center gap-6 mb-12">
          <a
            href="mailto:ayesha.afifa0@gmail.com"
            className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-md dark:shadow-sm hover:shadow-lg transition-all hover:scale-110"
            aria-label="Email"
          >
            <Mail size={24} className="text-blue-600 dark:text-blue-400" />
          </a>
          <a
            href="https://github.com/ayeshaafifa3"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-md dark:shadow-sm hover:shadow-lg transition-all hover:scale-110"
            aria-label="GitHub"
          >
            <Github size={24} className="text-gray-800 dark:text-gray-200" />
          </a>
          <a
            href="https://www.linkedin.com/in/ayesha-afifa-23665a14b/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-md dark:shadow-sm hover:shadow-lg transition-all hover:scale-110"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} className="text-blue-600 dark:text-blue-400" />
          </a>
        </div>

        <button
          onClick={() => scrollToSection('about')}
          className="animate-bounce"
          aria-label="Scroll to about section"
        >
          <ChevronDown size={40} className="text-blue-600 mx-auto" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
