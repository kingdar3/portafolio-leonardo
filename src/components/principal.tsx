import { FaGithub, FaExternalLinkAlt, FaChartBar } from "react-icons/fa";
import { useScroll } from "../context/scrollContext";

const Principal = () => {
  const { scrollMover } = useScroll();
  return (
    <section
      id="inicio"
      className="w-full min-h-[600px]
             flex flex-col items-center justify-center
             bg-neutral-50 p-4"
    >


      {/* BLOQUE PRINCIPAL */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 text-center lg:text-left">

        {/* Avatar */}
        <img
          src="https://imgs.search.brave.com/zUX4pANYeriCOsScEu_CcNtiYUBT58eWXjnkKgXnYB0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20vRUFGdndL/elctNDAvMS8wLzE2/MDB3L2NhbnZhLWZv/dG8tZGUtcGVyZmls/LXBhcmEtbGlua2Vk/aW4tZWxlZ2FudGUt/c2ltcGxlcy1kZWdy/YWQlQzMlQUEtcHJl/dG8tZS1icmFuY28t/TWxlZEh1YVhHanMu/anBn"
          alt="Perfil"
          className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white shadow-xl"
        />

        {/* Nombre */}
        <div className="flex flex-col items-center lg:items-start">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
            Leonardo Moisés Egoavil Espinoza
          </h1>
          <p className="text-lg text-gray-600 uppercase font-medium tracking-widest">
            ANALISTA DE DATOS
          </p>
        </div>

        {/* Íconos */}
        <div className="flex gap-3 justify-center">
          {[FaGithub, FaExternalLinkAlt, FaChartBar].map((Icon, i) => (
            <div
              key={i}
              className="
        flex items-center justify-center
        w-10 h-10 rounded-full
        border border-gray-300 dark:border-gray-700
        text-gray-600 dark:text-gray-300
        hover:bg-teal-50 hover:text-teal-600
        dark:hover:bg-teal-900/30 dark:hover:text-teal-400
        transition cursor-pointer
      "
            >
              <Icon size={18} />
            </div>
          ))}
        </div>

      </div>

      {/* BOTONES */}
      <div className="flex gap-3 mt-8">
        {/* CV → archivo externo */}
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 text-sm font-semibold uppercase tracking-wider
               text-gray-700 border border-gray-300 rounded-lg
               hover:bg-gray-100 transition shadow-sm cursor-pointer"
        >
          CV
        </a>
        {/* Contacto → scroll interno */}
        <button
          onClick={() => scrollMover("contacto")}
          className="px-4 py-2 text-sm font-semibold uppercase tracking-wider
               text-gray-700 border border-gray-300 rounded-lg
               hover:bg-gray-100 transition shadow-sm cursor-pointer"
        >
          Contacto
        </button>
      </div>
      {/* PROYECTOS */}
      <button
        onClick={() => scrollMover('proyectos')}
        className="flex flex-col items-center mt-6 text-xs uppercase text-gray-500 tracking-widest cursor-pointer"
      >
        Proyectos
        <svg
          className="w-4 h-4 animate-bounce mt-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </section>
  );
};

export default Principal;
