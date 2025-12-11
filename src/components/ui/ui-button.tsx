import { forwardRef } from "react";
import { Button as HeroButton } from "@heroui/button";
import type { ButtonProps as HeroButtonProps } from "@heroui/button";

export type UiButtonProps = Partial<Pick<HeroButtonProps, "color" | "size" | "radius">> & Omit<HeroButtonProps, "color" | "size" | "radius">;

const Button = forwardRef<HTMLButtonElement, UiButtonProps>((props, ref) => {
  const { color = "primary", size = "md", radius = "full", ...rest } = props as HeroButtonProps;

  return (
    <HeroButton ref={ref} color={color} size={size} radius={radius} {...(rest as HeroButtonProps)} />
  );
});

Button.displayName = "Button";

export default Button;
