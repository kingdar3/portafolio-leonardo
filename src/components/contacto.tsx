import React from "react";
import { Mail, MessageSquare } from "lucide-react";
import { FaLinkedin , FaGithub, FaPhoneSquareAlt} from "react-icons/fa";

interface ContactInfo {
  icon: React.ReactElement;
  title: string;
  value: string;
  link: string;
  description: string;
}

const contactData: ContactInfo[] = [
  {
    icon: <Mail className="h-5 w-5 text-teal-600 dark:text-teal-400 " />,
    title: "Correo",
    value: "leonardoegoavil.ing@gmail.com",
    link: "mailto:tu.analista@email.com",
    description: "Consultas profesionales y proyectos.",
  },
  {
    icon: <FaLinkedin className="h-5 w-5 text-teal-600 dark:text-teal-400" />,
    title: "LinkedIn",
    value: "Leonardo Moises Egoavil Espinoza",
    link: "https://www.linkedin.com/in/leonardo-moises-egoavil-espinoza-594539236?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    description: "Conexiones y oportunidades.",
  },
  {
    icon: <FaGithub className="h-5 w-5 text-teal-600 dark:text-teal-400" />,
    title: "GitHub",
    value: "leonardoEgoavil06",
    link: "https://github.com/leonardoEgoavil06",
    description: "Proyectos y código.",
  },
   {
    icon: <FaPhoneSquareAlt className="h-5 w-5 text-teal-600 dark:text-teal-400" />,
    title: "Celular",
    value: "912175099",
    link: "https://github.com/turepositorio",
    description: "Número de contacto",
  },
];

const Contacto = () => {
  return (
    <section
      id="contacto"
      className="py-24 dark:bg-gray-950 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ENCABEZADO */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            📈 Contacta para Colaborar
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
            ¿Tienes un desafío de datos? Hablemos.
          </p>
        </div>

        {/* CONTENIDO 50 / 50 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* CONTACT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contactData.map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  p-5 rounded-lg bg-white dark:bg-gray-900
                  border border-gray-200 dark:border-gray-800
                  shadow-sm hover:shadow-md
                  transition-transform hover:-translate-y-1
                  flex items-start gap-4
                "
              >
                <div className="p-2 rounded-md bg-teal-50 dark:bg-teal-900/30 shrink-0">
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="text-xs text-teal-600 dark:text-teal-400 break-all">
                    {item.value}
                  </p>

                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {item.description}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* FORMULARIO */}
          <div className="w-full">
            <div className="text-center mb-8">
              <MessageSquare className="h-10 w-10 text-teal-600 dark:text-teal-400 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                Solicitud de Análisis
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Respuesta en menos de 24h.
              </p>
            </div>

            <form className="space-y-6 p-8 rounded-xl bg-white dark:bg-gray-800 shadow-xl border-t-4 border-teal-500">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Nombre / Empresa
                </label>
                <input
                  type="text"
                  required
                  className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Correo
                </label>
                <input
                  type="email"
                  required
                  className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Mensaje
                </label>
                <textarea
                  rows={5}
                  required
                  className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <button
                type="submit"
                className="
                  w-full py-3 rounded-lg text-white font-medium
                  bg-teal-600 hover:bg-teal-700
                  transition shadow-lg hover:shadow-teal-500/40
                "
              >
                Enviar solicitud
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
