import { cn } from "cn";

import { TextInput, type TextInputProps } from "./text-input";

type OtpInputProps = Omit<
  TextInputProps,
  "dir" | "type" | "inputMode" | "autoComplete"
>;

export function OtpInput({ className, ...props }: OtpInputProps) {
  return (
    <TextInput
      {...props}
      className={cn("font-mono tracking-widest", className)}
      type="text"
      dir="ltr"
      inputMode="numeric"
      autoComplete="one-time-code"
    />
  );
}
