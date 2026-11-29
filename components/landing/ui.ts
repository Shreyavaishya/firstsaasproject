// Shared landing styles using Pixora colors and AlignUI design tokens.
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6a4df0]";
const button = `inline-flex items-center justify-center gap-2 rounded-10 text-label-sm cursor-pointer motion-safe:transition-[background-color,border-color,box-shadow,scale] motion-safe:duration-150 motion-safe:active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${focus}`;
const primary = "bg-ink text-white shadow-regular-xs hover:bg-ink/85 hover:shadow-regular-sm";
export const btnPrimary = `${button} ${primary} px-4 py-2`;
export const btnPrimaryLg = `${button} ${primary} px-6 py-3`;
export const btnSecondary = `${button} px-4 py-2 border border-line bg-surface text-ink shadow-regular-xs hover:bg-canvas`;
export const focusRing = focus;
export const card = "rounded-2xl border border-line bg-surface";
export const sectionTitle = "text-3xl font-semibold tracking-tight sm:text-4xl";
