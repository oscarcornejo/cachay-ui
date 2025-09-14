import { forwardRef } from "react";
import { PolymorphicRef, TextComponent, TextProps, TextTag } from "./Text.def";

export const Text = forwardRef(function Text<C extends TextTag = "span">(
  { as, color, children }: TextProps<C>,
  ref?: PolymorphicRef<C>
) {
  const Component = (as ?? "span") as TextTag as React.ElementType;
  const style = color ? { style: { color } } : {};

  return (
    <Component {...style} ref={ref}>
      {children}
    </Component>
  );
}) as TextComponent;
