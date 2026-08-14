import React from "react";
import "./Button.css";

export default function Button({
  href,
  children,
  kind = "default",
  className = "",
  ...props
}) {
  const cls = ["btn", kind === "primary" ? "primary" : "", className]
    .join(" ")
    .trim();
  return href ? (
    <a href={href} className={cls} {...props}>
      {children}
    </a>
  ) : (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
