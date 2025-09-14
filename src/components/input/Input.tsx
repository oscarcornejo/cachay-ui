import { InputProps } from "./Input.def";
import classes from "./Input.module.scss";

export const Input = ({
  id = "input",
  value = "",
  onChange = () => undefined,
  name = "input",
  placeholder = "",
  label = "",
  disabled = false,
  type = "text",
  size = "medium",
  rounded = "none",
  error = "",
}: InputProps) => {
  const className = `${classes.input} ${
    size === "small" ? classes.small : ""
  } ${size === "medium" ? classes.medium : ""} ${
    size === "large" ? classes.large : ""
  } ${rounded === "none" ? classes["rounded-none"] : ""} ${
    rounded === "small" ? classes["rounded-sm"] : ""
  } ${rounded === "medium" ? classes["rounded-md"] : ""} ${
    rounded === "large" ? classes["rounded-lg"] : ""
  } ${rounded === "full" ? classes["rounded-full"] : ""} ${
    !disabled ? classes["is-not-disabled"] : ""
  } ${disabled ? classes["is-disabled"] : ""} ${
    error ? classes["is-error"] : ""
  }`.trim();

  return (
    <div className={classes["container"]}>
      <label htmlFor={id} className={classes["label"]}>
        {label}
      </label>

      <input
        id={id}
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        disabled={disabled}
        className={className}
      />

      {error && <span className={classes["error"]}>{error}</span>}
    </div>
  );
};
