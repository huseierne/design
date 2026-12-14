import cl from "clsx/lite";
import type { ComponentProps } from "react";
import { styles } from "../index";
import full from "./assets/full.svg?raw";
import horizontal from "./assets/horizontal.svg?raw";
import wordmark from "./assets/wordmark.svg?raw";

/** The markup of each form of the logo. The web stories show the same HTML. */
export const logoSvgs = {
  full,
  horizontal,
  wordmark,
};

export type LogoProps = Omit<
  ComponentProps<"span">,
  "children" | "dangerouslySetInnerHTML"
> & {
  /**
   * Which form of the logo to show: the house blocks above the wordmark,
   * the house blocks beside it, or the wordmark alone.
   * @default 'full'
   */
  variant?: keyof typeof logoSvgs;
};

/**
 * The Huseierne logo. Set its height with `--huseierne-logo-height`.
 * The wordmark follows the text color; the house blocks keep the brand colors.
 */
export function Logo({ variant = "full", className, ...rest }: LogoProps) {
  return (
    <span
      className={cl(styles.logo, className)}
      data-variant={variant}
      data-testid="main-logo"
      role="img"
      aria-label="Huseierne"
      // Our own static SVG files, never user input
      // biome-ignore lint/security/noDangerouslySetInnerHtml: see above
      dangerouslySetInnerHTML={{ __html: logoSvgs[variant] }}
      {...rest}
    />
  );
}
