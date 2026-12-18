import { useId, useState } from "react";
import Icon from "../Icons";

// Labelled input with a leading icon. type="password" gets a show/hide toggle.
export default function Field({ label, icon, error, type = "text", ...rest }) {
  const id = useId();
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="field__control">
        <Icon name={icon} size={18} />
        <input id={id} type={isPassword && show ? "text" : type} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} {...rest} />
        {isPassword && (
          <button type="button" className="field__toggle" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>
            <Icon name={show ? "eyeOff" : "eye"} size={18} />
          </button>
        )}
      </div>
      {error && <p className="field__error" id={`${id}-e`}>{error}</p>}
    </div>
  );
}
