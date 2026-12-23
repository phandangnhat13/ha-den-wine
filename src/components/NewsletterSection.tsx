import { useId, useState, type FormEvent } from "react";
import { SITE } from "../data/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Newsletter sign-up with local validation only. Nothing is sent or stored —
 * the success state is a clearly labelled demo response.
 */
export default function NewsletterSection() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const { kicker, title, text, placeholder, button, note, error, success } = SITE.newsletter;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="newsletter" aria-labelledby={`${id}-title`}>
      <div className="wrap newsletter__inner">
        <div className="newsletter__copy">
          <span className="newsletter__kicker">{kicker}</span>
          <h2 id={`${id}-title`} className="newsletter__title">
            {title}
          </h2>
          <p className="newsletter__text">{text}</p>
        </div>

        <form className="newsletter__form" onSubmit={submit} noValidate>
          <label htmlFor={`${id}-email`} className="sr-only">
            Email address
          </label>
          <div className={`newsletter__row${status === "error" ? " has-error" : ""}`}>
            <input
              id={`${id}-email`}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={placeholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              aria-invalid={status === "error"}
              aria-describedby={`${id}-msg`}
            />
            <button type="submit" className="newsletter__btn">
              {button}
            </button>
          </div>
          <p
            id={`${id}-msg`}
            className={`newsletter__msg${status === "error" ? " is-error" : status === "success" ? " is-success" : ""}`}
            role={status === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            {status === "error" ? error : status === "success" ? success : ""}
          </p>
          <p className="newsletter__note">{note}</p>
        </form>
      </div>
    </section>
  );
}
