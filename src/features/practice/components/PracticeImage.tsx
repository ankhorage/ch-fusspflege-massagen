import Image from 'next/image';

const assets = {
  'portrait': [353, 465],
  'certificate-diabetic-foot': [367, 261],
  'certificate-3to': [255, 355],
  'foot-bath': [500, 332],
  'pedicure': [463, 326],
  'paraffin': [500, 375],
  'reflexology': [500, 375],
  'french-before': [264, 193],
  'french-after': [264, 192],
  'manicure': [244, 162],
  'manicure-detail': [216, 258],
  'massage': [244, 239],
  'contact': [387, 257],
  'dogs': [387, 353],
  '3to-principle': [288, 151],
} as const;

/*** Render a locally hosted practice photograph with its intrinsic dimensions. */
export default function PracticeImage({
  name,
  alt,
  className = 'practice-photo',
}: {
  name: keyof typeof assets;
  alt: string;
  className?: string;
}) {
  const [width, height] = assets[name];
  return (
    <div className={className}>
      <Image
        src={'/images/' + name + '.webp'}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 760px) 100vw, 45vw"
        unoptimized
      />
    </div>
  );
}
