import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Image from 'next/image';
import type { ReactNode } from 'react';
const assets = {
 'portrait':[694,918], 'certificate-diabetic-foot':[734,522], 'certificate-3to':[510,710],
 'foot-bath':[1000,664], 'pedicure':[820,540], 'paraffin':[1000,750], 'reflexology':[1000,750],
 'french-before':[528,386], 'french-after':[528,384], 'manicure':[488,324], 'manicure-detail':[432,516],
 'massage':[488,478], 'contact':[774,514], 'dogs':[774,706], '3to-principle':[480,230],
} as const;
/*** Render locally hosted approved legacy photography when available in the build input. */
export default function PracticeImage({name,alt,children,className='practice-photo'}:{name:keyof typeof assets;alt:string;children?:ReactNode;className?:string}) {
 const file=name+'.webp';
 if(!existsSync(join(process.cwd(),'public','images',file)))return children??null;
 const [width,height]=assets[name];
 return <div className={className}><Image src={'/images/'+file} alt={alt} width={width} height={height} sizes="(max-width: 760px) 100vw, 45vw" unoptimized/></div>;
}
