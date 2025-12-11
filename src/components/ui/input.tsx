import { forwardRef } from "react";
import { Input as HeroInput } from "@heroui/input";
import type { InputProps as HeroInputProps } from "@heroui/input";

export type UiInputProps = Partial<Pick<HeroInputProps, "size" | "radius">> & Omit<HeroInputProps, "size" | "radius">;

const UiInput = forwardRef<HTMLInputElement, UiInputProps>((props, ref) => {
  const { size = "md", radius = "md", ...rest } = props as HeroInputProps;

  return <HeroInput ref={ref} size={size} radius={radius} {...(rest as HeroInputProps)} />;
});

UiInput.displayName = "UiInput";

export default UiInput;
