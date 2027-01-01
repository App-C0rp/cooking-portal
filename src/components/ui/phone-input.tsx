import { TextInput, type TextInputProps } from "./text-input";

type PhoneInputProps = Omit<TextInputProps, "dir" | "type" | "inputMode">;

export function PhoneInput({
  autoComplete = "tel",
  ...props
}: PhoneInputProps) {
  return (
    <TextInput
      {...props}
      type="tel"
      inputMode="tel"
      autoComplete={autoComplete}
      dir="ltr"
    />
  );
}
