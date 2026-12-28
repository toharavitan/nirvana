import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

/**
 * The small tracked-out label that opens a section. Deliberately quiet — it
 * orients the reader without competing with the headline underneath. Rest
 * props are spread so `data-reveal` reaches the DOM.
 */
export function Eyebrow({
  children,
  className = "",
  ...rest
}: {
  children: ReactNode;
  className?: string;
} & ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className={
        "flex items-center gap-4 font-sans text-[0.7rem] font-medium uppercase " +
        `tracking-[0.28em] text-stone ${className}`
      }
      {...rest}
    >
      <span>{children}</span>
    </p>
  );
}

/**
 * Section headline. Serif, light weight, tight leading — the weight comes from
 * the size and the space around it rather than from the stroke.
 */
export function Headline({
  children,
  as: Tag = "h2",
  className = "",
  ...rest
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
} & ComponentPropsWithoutRef<"h2">) {
  return (
    <Tag
      className={
        "font-rector text-[length:var(--text-headline)] font-normal " +
        `leading-[1.08] tracking-[-0.01em] text-balance ${className}`
      }
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Lead({
  children,
  className = "",
  ...rest
}: {
  children: ReactNode;
  className?: string;
} & ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className={
        "font-sans text-[length:var(--text-lead)] font-light leading-[1.7] " +
        `text-clay text-pretty ${className}`
      }
      {...rest}
    >
      {children}
    </p>
  );
}
