import React, { createContext, useContext, useState, useEffect } from "react";
import { ThemeContextProps, ThemeProviderProps } from "./ThemeProvider.def";

// Crea el contexto para el tema
const ThemeContext = createContext<ThemeContextProps>(null);

// Componente ThemeProvider
export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [darkTheme, setDarkTheme] = useState(false); // Estado para controlar el tema

  useEffect(() => {
    document.documentElement.setAttribute(
      "theme-mode",
      darkTheme ? "dark" : "light"
    );
  }, [darkTheme]);

  // Función para alternar el tema
  const toggleTheme = () => setDarkTheme((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
