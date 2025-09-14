import {
  ComponentPropsWithoutRef,
  ComponentPropsWithRef,
  ElementType,
  PropsWithChildren,
  ReactElement,
} from "react";

type Rainbow =
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "indigo"
  | "violet";

export type TextTag = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type AsProp<C extends TextTag> = {
  as?: C;
};

type PropsToOmit<C extends TextTag, P> = keyof (AsProp<C> & P);

// This is the first reusable type utility we built
type PolymorphicComponentProp<
  C extends TextTag,
  Props = {}
> = PropsWithChildren<Props & AsProp<C>> &
  Omit<ComponentPropsWithoutRef<C>, PropsToOmit<C, Props>>;

// This is a new type utitlity with ref!
type PolymorphicComponentPropWithRef<
  C extends TextTag,
  Props = {}
> = PolymorphicComponentProp<C, Props> & { ref?: PolymorphicRef<C> };

// This is the type for the "ref" only
export type PolymorphicRef<C extends ElementType> =
  ComponentPropsWithRef<C>["ref"];

/** This is the updated component props using PolymorphicComponentPropWithRef **/
export type TextProps<C extends TextTag> = PolymorphicComponentPropWithRef<
  C,
  { color?: Rainbow | "black" }
>;

/** This is the type used in the type annotation for the component **/
export type TextComponent = <C extends TextTag = "span">(
  props: TextProps<C>
) => ReactElement | null;
