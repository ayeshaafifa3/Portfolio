import { Code2, Brain, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code2,
      skills: ['Python', 'Java', 'C/C++', 'SQL'],
      color: 'cyan',
    },
    {
      title: 'AI/ML & Frameworks',
      icon: Brain,
      skills: [
        'TensorFlow / Keras',
        'PyTorch',
        'LangChain',
        'Hugging Face Transformers',
        'Scikit-learn',
        'Google Agent Development Kit (ADK)',
        'OpenAI GPT',
      ],
      color: 'cyan',
    },
    {
      title: 'Core AI/ML Skills',
      icon: Brain,
      skills: [
        'Machine Learning',
        'Deep Learning',
        'Natural Language Processing',
        'Computer Vision',
        'Generative AI',
        'Reinforcement Learning',
        'Prompt Engineering',
      ],
      color: 'cyan',
    },
    {
      title: 'Data Science',
      icon: Database,
      skills: [
        'Data Cleaning & Preprocessing',
        'Exploratory Data Analysis',
        'Statistical Analysis',
        'Data Visualization',
      ],
      color: 'cyan',
    },
    {
      title: 'Tools',
      icon: Wrench,
      skills: ['Git', 'GitHub', 'VS Code'],
      color: 'cyan',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; icon: string; iconBg: string }> = {
      blue: { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'text-blue-600', iconBg: 'bg-blue-100' },
      cyan: { bg: 'bg-cyan-50', border: 'border-cyan-200', icon: 'text-cyan-600', iconBg: 'bg-cyan-100' },
      teal: { bg: 'bg-teal-50', border: 'border-teal-200', icon: 'text-teal-600', iconBg: 'bg-teal-100' },
      sky: { bg: 'bg-sky-50', border: 'border-sky-200', icon: 'text-sky-600', iconBg: 'bg-sky-100' },
      slate: { bg: 'bg-slate-50', border: 'border-slate-200', icon: 'text-slate-600', iconBg: 'bg-slate-100' },
    };
    return colors[color];
  };

  return (
    <section id="skills" className="py-20 px-4 bg-white/50 dark:bg-slate-900/40 transition-colors">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800 dark:text-gray-100">
          Skills & Expertise
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mb-12"></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const colorClasses = getColorClasses(category.color);

            const cardBase = 'rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1';
            const wrapperClass = `${colorClasses.bg} dark:bg-slate-800 border-2 ${colorClasses.border} ${cardBase} dark:border-slate-700`;
            const iconContainer = `p-2 ${colorClasses.iconBg} dark:bg-slate-700 rounded-lg ${colorClasses.icon}`;
            const badgeClass = 'px-3 py-1 bg-white dark:bg-slate-700 rounded-full text-sm text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-slate-700 hover:border-gray-300 transition-colors';

            return (
              <div key={index} className={wrapperClass}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={iconContainer}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className={badgeClass}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
