import React, { memo, forwardRef } from "react";
import Link from "next/link";
import "./Button.scss";

const Button = forwardRef(function Button(
  {
    onClick,
    to,
    children,
    ariaLabel,
    type = "button",
    light,
    transparent,
    dark,
    download,
    className = "",
    target,
    rel,
  },
  ref
) {
  const classes = [
    "btn",
    light && "btn--light",
    transparent && "btn--transparent",
    dark && "btn--dark",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const formattedChildren =
    typeof children === "string"
      ? children.replace(/^./, (char) => char.toUpperCase())
      : children;

  const commonProps = {
    className: classes,
    "aria-label": ariaLabel,
    ref,
  };

  if (download) {
    return (
      <a
        href={to}
        {...commonProps}
        download
        target={target}
        rel={target === "_blank" ? rel || "noopener noreferrer" : undefined}
      >
        {formattedChildren}
      </a>
    );
  }

  if (to) {
    return (
      <Link
        href={to}
        {...commonProps}
        target={target}
        rel={target === "_blank" ? rel || "noopener noreferrer" : undefined}
      >
        {formattedChildren}
      </Link>
    );
  }

  return (
    <button {...commonProps} onClick={onClick} type={type}>
      {formattedChildren}
    </button>
  );
});

export default memo(Button);