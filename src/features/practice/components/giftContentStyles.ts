export const giftContentStyles = `
[data-gift-content] .gift-presentation {
  display: grid;
  grid-template-columns: minmax(0, 1.28fr) minmax(18rem, 0.72fr);
  align-items: stretch;
  gap: clamp(1.25rem, 4vw, 4.5rem);
  margin-block: clamp(2.5rem, 6vw, 5.5rem);
}

[data-gift-content] .gift-image-frame {
  position: relative;
  min-height: clamp(19rem, 37vw, 32rem);
  overflow: hidden;
  border-radius: 46% 46% var(--radius) var(--radius);
  background: var(--accent-soft);
  box-shadow: var(--shadow);
}

[data-gift-content] .gift-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

[data-gift-content] .gift-copy {
  align-self: center;
  padding: clamp(2rem, 4.5vw, 4.5rem);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

[data-gift-content] .gift-name {
  margin-bottom: 1rem;
  color: var(--accent);
  font-size: var(--text-eyebrow);
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

[data-gift-content] .gift-subtitle {
  margin-bottom: 1.75rem;
  color: var(--accent);
  font-family: var(--font-heading);
  font-size: var(--text-h3);
}

[data-gift-content] .gift-description {
  max-width: 38rem;
  color: var(--muted);
}

[data-gift-content] .gift-action {
  margin-top: 2rem;
}

:root[data-design='elegance'] [data-gift-content] .gift-presentation {
  grid-template-columns: minmax(0, 1.5fr) minmax(19rem, 0.55fr);
  gap: clamp(2rem, 6vw, 7rem);
}

:root[data-design='elegance'] [data-gift-content] .gift-image-frame {
  border-radius: 0;
  box-shadow: none;
}

:root[data-design='elegance'] [data-gift-content] .gift-copy {
  border-width: 1px 0;
  border-radius: 0;
  box-shadow: none;
}

:root[data-design='elegance'] [data-gift-content] .gift-name {
  color: color-mix(in srgb, var(--accent) 70%, #c7a75a);
}

:root[data-design='care'] [data-gift-content] .gift-presentation {
  grid-template-columns: minmax(0, 1fr) minmax(19rem, 0.8fr);
  gap: 0;
  border: 1px solid var(--line);
  background: var(--surface);
}

:root[data-design='care'] [data-gift-content] .gift-image-frame {
  min-height: clamp(20rem, 37vw, 30rem);
  border-radius: 0;
  box-shadow: none;
}

:root[data-design='care'] [data-gift-content] .gift-copy {
  position: relative;
  align-self: stretch;
  border: 0;
  border-radius: 0;
  box-shadow: none;
}

:root[data-design='care'] [data-gift-content] .gift-copy::before {
  position: absolute;
  inset-block: clamp(2rem, 5vw, 4.5rem);
  left: 0;
  width: 6px;
  background: var(--accent);
  content: '';
}

@media (max-width: 760px) {
  [data-gift-content] .gift-presentation,
  :root[data-design='elegance'] [data-gift-content] .gift-presentation,
  :root[data-design='care'] [data-gift-content] .gift-presentation {
    grid-template-columns: 1fr;
  }

  [data-gift-content] .gift-image-frame,
  :root[data-design='care'] [data-gift-content] .gift-image-frame {
    min-height: 16rem;
  }

  :root[data-design='care'] [data-gift-content] .gift-copy::before {
    inset-inline: clamp(2rem, 8vw, 4.5rem) auto;
    inset-block: 0 auto;
    width: auto;
    height: 6px;
  }
}
`;
