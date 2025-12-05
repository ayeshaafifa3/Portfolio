import { MapPin, Phone, Mail } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800 dark:text-gray-100">
          About Me
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mb-12"></div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl dark:shadow-lg p-8 md:p-12 transition-colors">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Hello!</h3>
              <p className="text-gray-600 dark:text-gray-200 leading-relaxed mb-6 text-justify">
                I'm a passionate AI/ML engineer currently pursuing my Master's in Computer Applications
                with a specialization in Generative AI at SRM University. With a strong foundation in
                machine learning, deep learning, and full-stack development, I love building intelligent
                systems that solve real-world problems.
              </p>
              <p className="text-gray-600 dark:text-gray-200 leading-relaxed mb-6 text-justify">
                My expertise spans across Natural Language Processing, Computer Vision, and modern web
                technologies. I've worked on diverse projects ranging from AI agents and predictive
                analytics to full-stack e-commerce applications.
              </p>
              <p className="text-gray-600 dark:text-gray-200 leading-relaxed text-justify">
                I'm always eager to learn new technologies and contribute to innovative projects that
                push the boundaries of what's possible with AI and software engineering.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-100">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-slate-700/40 rounded-lg hover:bg-blue-100 dark:hover:bg-slate-700 transition-colors">
                  <MapPin size={24} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-gray-200">Location</p>
                    <p className="text-gray-600 dark:text-gray-300">Chennai, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-slate-700/40 rounded-lg hover:bg-blue-100 dark:hover:bg-slate-700 transition-colors">
                  <Mail size={24} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-gray-200">Email</p>
                    <a
                      href="mailto:ayesha.afifa0@gmail.com"
                      className="text-blue-600 dark:text-blue-400 hover:underline break-all"
                    >
                      ayesha.afifa0@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-slate-700/40 rounded-lg hover:bg-blue-100 dark:hover:bg-slate-700 transition-colors">
                  <Phone size={24} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-gray-200">Phone</p>
                    <a
                      href="tel:+917479573260"
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      +91-7479573260
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
