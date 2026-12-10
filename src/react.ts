/// <reference path="../designsystemet/types.d.ts" preserve="true" />
/**
 * The design system for React: Designsystemet's components as they are, and
 * Huseierne's own. Applications import all of them from here, and not from
 * `@digdir/designsystemet-react`, so the application and the design system
 * share one copy of Designsystemet.
 *
 * Designsystemet's components: https://designsystemet.no/en/components
 */

// The stylesheet, with the theme of Huseierne
import './index';

export * from '@digdir/designsystemet-react';
export { Logo, type LogoProps } from './logo/logo.react';
