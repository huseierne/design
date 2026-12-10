/**
 * The design system for the web, without a framework.
 *
 * Applications set the class names from `styles` on their own HTML,
 * in whatever they use to make it. The names are stable (`huseierne-logo`),
 * so pages without JavaScript can write them by hand.
 */

// Designsystemet's components, with their own class names (`ds-button`).
// Imported here and not in `styles.module.css`, where CSS Modules would rename them.
import '@digdir/designsystemet-css';

// Behaviour for Designsystemet's components, like popovers, tabs and tooltips.
// https://github.com/digdir/designsystemet/tree/main/packages/web
import '@digdir/designsystemet-web';
import css from './styles.module.css';

/**
 * The class names of the design system.
 *
 * Components Designsystemet has are used with its own class names, which are
 * not in `styles`: `<button class="ds-button" data-variant="secondary">`.
 *
 * @example
 * <span class={styles.logo} data-variant='full' role='img' aria-label='Huseierne'>…</span>
 */
export const styles = {
  logo: css.logo,
};
