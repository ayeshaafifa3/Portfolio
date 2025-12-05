import { Award, CheckCircle } from 'lucide-react';

const Certificates = () => {
  const certificates = [
    {
      title: 'AWS Certified Developer',
      issuer: 'Amazon Web Services',
      specialization: 'Data Engineering',
      icon: '☁️',
      color: 'blue',
    },
    {
      title: 'Google Android Developer',
      issuer: 'Google',
      type: 'Virtual Internship',
      icon: '📱',
      color: 'cyan',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; icon: string }> = {
      blue: {
        bg: 'bg-gradient-to-br from-blue-50 to-cyan-50',
        border: 'border-blue-200',
        icon: 'text-blue-600',
      },
      cyan: {
        bg: 'bg-gradient-to-br from-cyan-50 to-teal-50',
        border: 'border-cyan-200',
        icon: 'text-cyan-600',
      },
    };
    return colors[color];
  };

  return (
  <section id="certificates" className="py-20 px-4 bg-white/5 dark:bg-slate-900/20 transition-colors">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800 dark:text-gray-100">
          Certifications
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mb-12"></div>

        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => {
            const colorClasses = getColorClasses(cert.color);

            return (
              <div
                key={index}
                className={`${colorClasses.bg} border-2 ${colorClasses.border} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 dark:border-slate-700 dark:from-slate-800 dark:to-slate-700`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-md text-3xl">
                    {cert.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{cert.title}</h3>
                      <CheckCircle size={24} className={colorClasses.icon} />
                    </div>
                    <p className="text-gray-700 dark:text-gray-200 font-medium mb-1">{cert.issuer}</p>
                    {cert.specialization && (
                      <p className={`text-sm ${colorClasses.icon} font-medium`}>
                        {cert.specialization}
                      </p>
                    )}
                    {cert.type && (
                      <p className={`text-sm ${colorClasses.icon} font-medium`}>
                        {cert.type}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-slate-700">
                  <Award size={18} className={colorClasses.icon} />
                  <span className="text-sm text-gray-600 dark:text-gray-300">Professional Certification</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
