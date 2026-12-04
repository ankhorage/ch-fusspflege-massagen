import Image from 'next/image';

const assets = new Map<PracticeImageName, PracticeImageAsset>([
  ['portrait', [353, 465, '/images/portrait.webp']],
  ['certificate-diabetic-foot', [367, 261, '/images/certificate-diabetic-foot.webp']],
  ['certificate-3to', [255, 355, '/images/certificate-3to.webp']],
  ['foot-bath', [500, 332, '/images/foot-bath.webp']],
  ['pedicure', [463, 326, '/images/pedicure.webp']],
  ['paraffin', [500, 375, '/images/paraffin.webp']],
  ['reflexology', [500, 375, '/images/reflexology.webp']],
  ['french-before', [264, 193, '/images/french-before.webp']],
  ['french-after', [264, 192, '/images/french-after.webp']],
  ['manicure', [244, 162, '/images/manicure.webp']],
  ['manicure-detail', [216, 258, '/images/manicure-detail.webp']],
  ['massage', [244, 239, '/images/massage.webp']],
  ['contact', [387, 257, '/images/contact.webp']],
  ['dogs', [387, 353, '/images/dogs.webp']],
  ['gift-envelope', [1916, 821, '/images/carousel/gifts/01-gift-envelope.webp']],
  ['3to-principle', [288, 151, '/images/3to-principle.webp']],
  ['3to-example-before', [144, 141, '/images/3to-example-before.webp']],
  ['3to-example-after', [155, 141, '/images/3to-example-after.webp']],
  ['3to-step-01', [151, 156, '/images/3to-step-01.webp']],
  ['3to-step-02', [151, 156, '/images/3to-step-02.webp']],
  ['3to-step-03', [151, 157, '/images/3to-step-03.webp']],
  ['3to-step-04', [151, 157, '/images/3to-step-04.webp']],
  ['3to-step-05', [155, 139, '/images/3to-step-05.webp']],
  ['3to-step-06', [155, 139, '/images/3to-step-06.webp']],
  ['3to-step-07', [155, 168, '/images/3to-step-07.webp']],
  ['3to-step-08', [155, 168, '/images/3to-step-08.webp']],
  ['3to-step-09', [155, 128, '/images/3to-step-09.webp']],
  ['3to-step-10', [155, 128, '/images/3to-step-10.webp']],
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
  const [width, height, src] = dimensions;
  return (
    <div className={className}>
      <Image
        src={src}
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
  | 'gift-envelope'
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

type PracticeImageAsset = readonly [width: number, height: number, src: string];
