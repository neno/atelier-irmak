import { FC } from 'react';
import { NextImage } from '@/ui/NextImage';
import { IAsset, IFlyingCarpet } from '@/schema/types';

import { coverScale } from '@/lib/helpers';

import styles from './FlyingCarpet41.module.css';
import { FlyingCarpetHeader } from '../flying-carpet-header/FlyingCarpetHeader';

// Share of the container width and aspect ratio of each grid area (see module.css).
// Only the last image is visible below `lg`, and it is the largest one.
const AREAS = [
  { share: 1 / 6, ratio: 1 },
  { share: 1 / 6, ratio: 1 / 2 },
  { share: 1 / 3, ratio: 2 },
  { share: 1 / 2, ratio: 1 },
];
const MAIN_INDEX = AREAS.length - 1;

const imageSizes = (item: IAsset, index: number) => {
  const { share, ratio } = AREAS[index] ?? AREAS[MAIN_INDEX];
  const scale = coverScale(item, ratio);
  const px = (container: number) => Math.round(container * share * scale);
  return [
    `(min-width: 1536px) ${px(1536)}px`,
    `(min-width: 1280px) ${px(1280)}px`,
    `(min-width: 1024px) ${px(1024)}px`,
    `(min-width: 768px) ${px(768)}px`,
    `${Math.round(100 * scale)}vw`,
  ].join(', ');
};

export const FlyingCarpet41: FC<Omit<IFlyingCarpet, '__typename'>> = ({
  text,
  mediaCollection,
  link,
  template,
  backgroundColor,
}) => {
  return (
    <section className={styles.container}>
      <FlyingCarpetHeader
        template={template}
        text={text}
        link={link}
        backgroundColor={backgroundColor}
      />
      {mediaCollection?.items.map((item, index) => (
        <div key={item.url} className={styles[`img${index + 1}`]}>
          <NextImage
            src={item.url}
            alt={item.description}
            width={item.width}
            height={item.height}
            priority={index === MAIN_INDEX}
            quality={60}
            sizes={imageSizes(item, index)}
            className='w-full h-full object-cover object-center'
          />
        </div>
      ))}
    </section>
  );
};
