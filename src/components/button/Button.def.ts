export type ButtonOnly = {
  as?: "button";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export type AnchorOnly = {
  as: "a";
  href: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

/** Variante opcional de estilo (si usas CSS/DS) */
export type ActionBase = {
  variant?: "primary" | "secondary" | "link";
};

export type ActionProps = (ButtonOnly | AnchorOnly) & ActionBase;
