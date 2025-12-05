import { Bot, ShoppingCart, Heart, ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'CSV Query Agent',
      icon: Bot,
      description:
        'An intelligent AI agent that converts natural language questions into SQL queries for CSV files, enabling seamless data exploration.',
      tech: ['Google ADK', 'DuckDB', 'FastAPI', 'Python'],
      highlights: [
        'Natural language to SQL conversion',
        'Lightweight FastAPI backend',
        'Multi-step reasoning capabilities',
      ],
      color: 'blue',
    },
    {
      title: 'Pet Store MERN',
      icon: ShoppingCart,
      description:
        'A full-featured e-commerce platform with modern UI/UX, secure authentication, and real-time data management.',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      highlights: [
        'User authentication & authorization',
        'Shopping cart functionality',
        'RESTful API architecture',
        'Responsive design',
      ],
      color: 'cyan',
    },
    {
      title: 'CardioGuard Insight',
      icon: Heart,
      description:
        'A machine learning-powered heart disease prediction system with intuitive dashboard for health risk assessment.',
      tech: ['Python', 'Scikit-learn', 'Decision Tree', 'Random Forest', 'KNN'],
      highlights: [
        'Multiple ML algorithms comparison',
        'Clinical data processing & EDA',
        'Interactive risk prediction dashboard',
      ],
      color: 'teal',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; icon: string; badge: string }> = {
      blue: {
        bg: 'bg-gradient-to-br from-blue-50 to-cyan-50',
        icon: 'text-blue-600',
        badge: 'bg-blue-100 text-blue-700'
      },
      cyan: {
        bg: 'bg-gradient-to-br from-cyan-50 to-teal-50',
        icon: 'text-cyan-600',
        badge: 'bg-cyan-100 text-cyan-700'
      },
      teal: {
        bg: 'bg-gradient-to-br from-teal-50 to-emerald-50',
        icon: 'text-teal-600',
        badge: 'bg-teal-100 text-teal-700'
      },
    };
    return colors[color];
  };

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800 dark:text-gray-100">
          Featured Projects
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mb-12"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const colorClasses = getColorClasses(project.color);

            return (
              <div
                key={index}
                className={`${colorClasses.bg} rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-slate-700 dark:from-slate-800 dark:to-slate-700`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 bg-white dark:bg-slate-800 rounded-xl shadow-md ${colorClasses.icon}`}>
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{project.title}</h3>
                </div>

                <p className="text-gray-600 dark:text-gray-200 mb-4 leading-relaxed">{project.description}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-gray-600 dark:text-gray-300 flex items-start gap-2">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${colorClasses.icon} bg-current flex-shrink-0`}></span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${colorClasses.badge} dark:bg-slate-700 dark:text-gray-200`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-200 hover:text-gray-800 dark:hover:text-gray-100 transition-colors group">
                  <span>View Details</span>
                  <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
