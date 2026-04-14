/**
 * Shared animation constants for Framer Motion.
 * The cubic bezier tuple is typed as [number, number, number, number]
 * so TypeScript correctly resolves it to Framer Motion's BezierDefinition type.
 */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];
