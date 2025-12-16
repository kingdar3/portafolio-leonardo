import { useState } from "react";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import "swiper/swiper-bundle.css";

type Proyecto = {
  id: number;
  titulo: string;
  descripcion: string;
  imagen: string;
  herramientas: string[];
};

const proyectos: Proyecto[] = [
  {
    id: 1,
    titulo: "Dashboard de Ventas",
    descripcion:
      "Análisis de ventas mensuales con métricas clave, segmentación y visualización interactiva.",
    imagen: "/img/proyecto1.jpg",
    herramientas: ["Power BI", "SQL", "Excel"],
  },
  {
    id: 2,
    titulo: "ETL de Productos",
    descripcion:
      "Pipeline ETL para limpiar, transformar y cargar datos de inventario automatizados.",
    imagen: "/img/proyecto2.jpg",
    herramientas: ["Python", "Pandas", "ETL"],
  },
  {
    id: 3,
    titulo: "Análisis de Clientes",
    descripcion:
      "Segmentación de clientes usando clustering y métricas de comportamiento.",
    imagen: "/img/proyecto3.jpg",
    herramientas: ["Python", "Scikit-learn", "SQL"],
  },
];

const Proyectos = () => {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  return (
    <section
      id="proyectos"
      className="w-full py-24 px-4 bg-gray-100 dark:bg-gray-950 transition-colors"
    >
      <div className="max-w-6xl mx-auto">
        {/* ENCABEZADO */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            📊 Proyectos Destacados
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
            Casos reales aplicando análisis de datos y visualización
          </p>
        </div>

        {/* SWIPER + CONTROLES */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation={{
              prevEl: ".proyectos-prev",
              nextEl: ".proyectos-next",
            }}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2 },
            }}
            onSwiper={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            onSlideChange={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
          >
            {proyectos.map((p) => (
              <SwiperSlide key={p.id} className="p-4">
                <div
                  className="
                    bg-white dark:bg-gray-900
                    rounded-xl
                    border border-gray-200 dark:border-gray-800
                    shadow-sm hover:shadow-md
                    transition-transform hover:-translate-y-1
                    p-5
                    grid grid-rows-[160px_auto_72px_1fr]
                    h-full
                  "
                >
                  <img
                    src={p.imagen}
                    alt={p.titulo}
                    className="rounded-lg h-full w-full object-cover"
                  />

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">
                    {p.titulo}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 text-sm overflow-hidden">
                    {p.descripcion}
                  </p>

                  <div className="flex flex-wrap gap-2 items-end">
                    {p.herramientas.map((h, i) => (
                      <span
                        key={i}
                        className="
                          px-3 py-1
                          bg-teal-50 dark:bg-teal-900/30
                          text-teal-700 dark:text-teal-300
                          text-xs font-medium
                          rounded-full
                          border border-teal-200 dark:border-teal-800
                        "
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* CONTROLES EXTERNOS */}
          <div className="mt-4 flex md:justify-end justify-center">
            <div className="flex items-center gap-3">
              <button
                disabled={isBeginning}
                className={`
                  proyectos-prev
                  w-11 h-11
                  flex items-center justify-center
                  rounded-full
                  border
                  transition
                  ${
                    isBeginning
                      ? "cursor-not-allowed opacity-40 border-gray-200"
                      : "border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                  }
                `}
              >
                <FaArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-200" />
              </button>

              <button
                disabled={isEnd}
                className={`
                  proyectos-next
                  w-11 h-11
                  flex items-center justify-center
                  rounded-full
                  border
                  transition
                  ${
                    isEnd
                      ? "cursor-not-allowed opacity-40 border-gray-200"
                      : "border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                  }
                `}
              >
                <FaArrowRight className="w-5 h-5 text-gray-700 dark:text-gray-200" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Proyectos;
