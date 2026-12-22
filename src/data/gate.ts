// Coming-soon gate. In production every page redirects to /coming-soon,
// except the sections listed here (each one opens the page and everything under it).
// Full launch: set GATE_ON to false.
const GATE_ON = import.meta.env.PROD;
const OPEN_SECTIONS = ['/portfolio'];

export const isGated = (path: string) =>
  GATE_ON && !OPEN_SECTIONS.some(open => path === open || path.startsWith(`${open}/`));
