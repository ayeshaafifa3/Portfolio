import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Master of Computer Applications',
      specialization: 'Generative AI',
      institution: 'SRM University',
      location: 'Chennai, India',
      period: 'July 2024 – May 2026',
      status: 'In Progress',
      color: 'blue',
    },
    {
      degree: 'Bachelor of Computer Applications',
      institution: 'Karim City College',
      location: 'Chennai, India',
      period: 'July 2021 – May 2024',
      status: 'Completed',
      color: 'cyan',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; badge: string; border: string }> = {
      blue: {
        bg: 'bg-gradient-to-br from-blue-50 to-cyan-50',
        badge: 'bg-blue-600 text-white',
        border: 'border-blue-200',
      },
      cyan: {
        bg: 'bg-gradient-to-br from-cyan-50 to-teal-50',
        badge: 'bg-cyan-600 text-white',
        border: 'border-cyan-200',
      },
    };
    return colors[color];
  };

  return (
  <section id="education" className="py-20 px-4 bg-white/50 dark:bg-slate-900/40 transition-colors">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800 dark:text-gray-100">
          Education
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mb-12"></div>

        <div className="space-y-6">
          {education.map((edu, index) => {
            const colorClasses = getColorClasses(edu.color);

            return (
              <div
                key={index}
                className={`${colorClasses.bg} border-2 ${colorClasses.border} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 dark:border-slate-700 dark:from-slate-800 dark:to-slate-700`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-md">
                      <GraduationCap size={32} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">{edu.degree}</h3>
                      {edu.specialization && (
                        <p className="text-lg text-blue-600 dark:text-blue-400 font-medium mb-2">
                          Specialization: {edu.specialization}
                        </p>
                      )}
                      <p className="text-lg text-gray-700 dark:text-gray-200 font-medium">{edu.institution}</p>
                      <p className="text-gray-600 dark:text-gray-300">{edu.location}</p>
                      {/* regNo removed per user request */}
                    </div>
                  </div>

                  <div className="flex flex-col items-start md:items-end gap-2">
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${colorClasses.badge} dark:bg-slate-700 dark:text-gray-200`}>
                      {edu.status}
                    </span>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <Calendar size={16} />
                      <span className="text-sm">{edu.period}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
