import { createContext, useContext } from "react";

type ScrollContextType = {
  scrollMover: (id: string) => void;
};

const ScrollContext = createContext<ScrollContextType | null>(null);

export const ScrollProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const scrollMover = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <ScrollContext.Provider value={{ scrollMover }}>
      {children}
    </ScrollContext.Provider>
  );
};

export const useScroll = () => {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error("useScroll debe usarse dentro de ScrollProvider");
  }
  return context;
};
