import { ReactNode } from "react";

export type ThemeContextProps = {
  darkTheme: boolean;
  toggleTheme: () => void;
} | null;

export type ThemeProviderProps = {
  children: ReactNode;
};
