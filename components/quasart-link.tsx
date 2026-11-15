import type { ComponentProps, ReactNode } from "react";
import { buttonClass, type ButtonVariant } from "./ui";
import { quasartUrl, type QuasartPlacement } from "@/lib/quasart";

/** A link to quasart.studio with UTM tags, opening in a new tab. */
export function QuasartLink({
  placement,
  path,
  ...props
}: Omit<ComponentProps<"a">, "href" | "target" | "rel"> & { placement: QuasartPlacement; path?: string }) {
  return <a {...props} href={quasartUrl(placement, path)} target="_blank" rel="noopener noreferrer" />;
}

/** The same link, styled like the site's buttons. */
export function QuasartButton({
  placement,
  path,
  variant = "primary",
  className = "",
  children,
}: {
  placement: QuasartPlacement;
  path?: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <QuasartLink placement={placement} path={path} className={buttonClass(variant, className)}>
      {children}
      <span aria-hidden>↗</span>
    </QuasartLink>
  );
}
