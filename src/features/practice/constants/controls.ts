export const designs = ['natural', 'elegance', 'care'] as const;
export const appearances = ['light', 'dark', 'system'] as const;

export type Design = (typeof designs)[number];
export type Appearance = (typeof appearances)[number];

/*** Return the next design in the stable circular practice design sequence. */
export function getNextDesign(design: Design): Design {
  return designs[(designs.indexOf(design) + 1) % designs.length] ?? designs[0];
}

/*** Return the next appearance preference in the stable circular appearance sequence. */
export function getNextAppearance(appearance: Appearance): Appearance {
  return appearances[(appearances.indexOf(appearance) + 1) % appearances.length] ?? appearances[0];
}
