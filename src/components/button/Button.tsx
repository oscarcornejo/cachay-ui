import { ActionBase, ActionProps, AnchorOnly, ButtonOnly } from "./Button.def";

import classes from "./Button.module.scss";

export function Button({ as, variant, ...rest }: ActionProps) {
  if (as === "a") {
    const { target, rel, ...anchorRest } = rest as AnchorOnly & ActionBase;
    const safeRel =
      target === "_blank"
        ? [rel, "noopener", "noreferrer"].filter(Boolean).join(" ")
        : rel;

    return <a {...(anchorRest as any)} target={target} rel={safeRel} />;
  }

  // default 'button'
  const btnProps = rest as ButtonOnly & ActionBase;
  // Por defecto type="button" para evitar submits accidentales
  if (!("type" in btnProps) || !btnProps.type) {
    (btnProps as any).type = "button";
  }

  return <button className={classes.container} {...(btnProps as any)} />;
}
