export interface InputProps {
  id?: string;
  value?: string | number;
  onChange?: () => void;
  name?: string;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
  type?: "text" | "number" | "password";
  size?: "small" | "medium" | "large";
  rounded?: "none" | "small" | "medium" | "large" | "full";
  error?: string;
}
