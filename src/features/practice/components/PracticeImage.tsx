import Image from 'next/image';

const assets = new Map<PracticeImageName, readonly [number, number]>([
  ['portrait', [353, 465]],
  ['certificate-diabetic-foot', [367, 261]],
  ['certificate-3to', [255, 355]],
  ['foot-bath', [500, 332]],
  ['pedicure', [463, 326]],
  ['paraffin', [500, 375]],
  ['reflexology', [500, 375]],
  ['french-before', [264, 193]],
  ['french-after', [264, 192]],
  ['manicure', [244, 162]],
  ['manicure-detail', [216, 258]],
  ['massage', [244, 239]],
  ['contact', [387, 257]],
  ['dogs', [387, 353]],
  ['3to-principle', [288, 151]],
  ['3to-example-before', [144, 141]],
  ['3to-example-after', [155, 141]],
  ['3to-step-01', [151, 156]],
  ['3to-step-02', [151, 156]],
  ['3to-step-03', [151, 157]],
  ['3to-step-04', [151, 157]],
  ['3to-step-05', [155, 139]],
  ['3to-step-06', [155, 139]],
  ['3to-step-07', [155, 168]],
  ['3to-step-08', [155, 168]],
  ['3to-step-09', [155, 128]],
  ['3to-step-10', [155, 128]],
]);

/*** Render a locally hosted practice photograph with its intrinsic dimensions. */
export default function PracticeImage({
  name,
  alt,
  className = 'practice-photo',
}: {
  name: PracticeImageName;
  alt: string;
  className?: string;
}) {
  const dimensions = assets.get(name);
  if (dimensions === undefined) return null;
  const [width, height] = dimensions;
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

type PracticeImageName =
  | 'portrait'
  | 'certificate-diabetic-foot'
  | 'certificate-3to'
  | 'foot-bath'
  | 'pedicure'
  | 'paraffin'
  | 'reflexology'
  | 'french-before'
  | 'french-after'
  | 'manicure'
  | 'manicure-detail'
  | 'massage'
  | 'contact'
  | 'dogs'
  | '3to-principle'
  | '3to-example-before'
  | '3to-example-after'
  | '3to-step-01'
  | '3to-step-02'
  | '3to-step-03'
  | '3to-step-04'
  | '3to-step-05'
  | '3to-step-06'
  | '3to-step-07'
  | '3to-step-08'
  | '3to-step-09'
  | '3to-step-10';
