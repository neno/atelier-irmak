import { IAsset } from '@/schema/types';
import { NextImage } from '@/ui/NextImage';
import { FC } from 'react';

interface TeaserImageProps {
  image: IAsset;
  sizes?: string;
}

// Image column of the reference and competence teasers
const DEFAULT_SIZES =
  '(min-width: 1536px) 940px, (min-width: 1280px) 780px, (min-width: 1024px) 620px, (min-width: 768px) 368px, calc(100vw - 2rem)';

export const TeaserImage: FC<TeaserImageProps> = ({
  image,
  sizes = DEFAULT_SIZES,
}) => (
  <NextImage
    src={image.url}
    width={image.width}
    height={image.height}
    alt={image.description}
    sizes={sizes}
    className='w-full h-full object-cover object-bottom'
  />
);
