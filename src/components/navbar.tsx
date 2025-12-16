import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useScroll } from "../context/scrollContext";
const Navbar = () => {
  const [open, setOpen] = useState(false);

  const { scrollMover } = useScroll();
  console.log(scrollMover);
  //funcion para offcanvas de para cerrar offcancas y hacer scroll
  const irASeccion = (id: string) => {
    scrollMover(id);
    setOpen(false);
  }
  return (
    <>
      {/* NAVBAR */}
      <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center md:justify-center">
          {/* Botón móvil */}
          <button
            className="md:hidden p-2"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>

          {/* Links desktop */}
          <ul className="hidden md:flex gap-6 text-lg">
            <li>
              <button onClick={() => scrollMover('inicio')} className="hover:text-teal-500 cursor-pointer">
                Inicio
              </button>
            </li>

            <li>
              <button onClick={() => scrollMover('habilidades')} className="hover:text-teal-500 cursor-pointer">
                Habilidades
              </button>
            </li>

            <li>
              <button onClick={() => scrollMover('proyectos')} className="hover:text-teal-500 cursor-pointer">
                Proyectos
              </button>
            </li>

            <li>
              <button onClick={() => scrollMover('contacto')} className="hover:text-teal-500 cursor-pointer">
                Contacto
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* OFFCANVAS móvil */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg 
  transform transition-transform duration-300 z-50
  ${open ? "translate-x-0" : "-translate-x-full"}`}
      >

        {/* Header del offcanvas */}
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h2 className="text-lg font-semibold">Menú</h2>
          <button onClick={() => setOpen(false)} className="p-2">
            <X />
          </button>
        </div>

        {/* Enlaces */}
        <ul className="flex flex-col gap-4 p-4 text-lg">
          <li>
            <button
              onClick={() => irASeccion("inicio")}
              className="hover:text-teal-500 cursor-pointer text-left"
            >
              Inicio
            </button>
          </li>

          <li>
            <button
              onClick={() => irASeccion("habilidades")}
              className="hover:text-teal-500 cursor-pointer text-left"
            >
              Habilidades
            </button>
          </li>

          <li>
            <button
              onClick={() => irASeccion("proyectos")}
              className="hover:text-teal-500 cursor-pointer text-left"
            >
              Proyectos
            </button>
          </li>

          <li>
            <button
              onClick={() => irASeccion("contacto")}
              className="hover:text-teal-500 cursor-pointer text-left"
            >
              Contacto
            </button>
          </li>
        </ul>

      </div>

      {/* Fondo oscuro cuando el offcanvas está abierto */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
        ></div>
      )}
    </>
  );
};

export default Navbar;
