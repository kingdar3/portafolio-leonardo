import { Database, BarChart3, LineChart, Brain, Code2 } from "lucide-react";

interface SkillCategory {
  icon: React.ReactElement;
  title: string;
  skills: string[];
}

const skillsData: SkillCategory[] = [
  {
    icon: <Database className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
    title: "Bases de Datos",
    skills: ["SQL", "PostgreSQL", "MySQL", "Modelado de datos", "Consultas complejas"],
  },
  {
    icon: <BarChart3 className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
    title: "Análisis & BI",
    skills: ["Power BI", "Excel Avanzado", "KPIs", "Dashboards", "ETL"],
  },
  {
    icon: <LineChart className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
    title: "Visualización",
    skills: ["Storytelling con datos", "Gráficos efectivos", "Reportes ejecutivos"],
  },
  {
    icon: <Brain className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
    title: "Estadística",
    skills: ["Estadística descriptiva", "Inferencia", "Análisis exploratorio (EDA)"],
  },
  {
    icon: <Code2 className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
    title: "Programación",
    skills: ["Python", "Pandas", "NumPy", "Automatización", "APIs"],
  },
];

const Habilidades = () => {
  return (
    <section
      id="habilidades"
      className="py-24 bg-white dark:bg-gray-950 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ENCABEZADO */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            🧠 Habilidades Técnicas
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
            Herramientas y competencias aplicadas a problemas reales de negocio
          </p>
        </div>

        {/* GRID DE HABILIDADES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, index) => (
            <div
              key={index}
              className="
                p-6 rounded-xl bg-gray-50 dark:bg-gray-900
                border border-gray-200 dark:border-gray-800
                shadow-sm hover:shadow-md
                transition-transform hover:-translate-y-1
              "
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-md bg-teal-50 dark:bg-teal-900/30">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-2">
                {category.skills.map((skill, i) => (
                  <li
                    key={i}
                    className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Habilidades;
