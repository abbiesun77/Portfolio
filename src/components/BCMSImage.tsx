import type { MediaImage } from '../types';

interface Props {
    media: MediaImage;
    clientConfig?: unknown;
    className?: string;
}

const BCMSImage: React.FC<Props> = ({ media, className = '' }) => {
    if (!media) return null;
    return <img src={media.src} alt={media.alt} className={className} loading="lazy" />;
};

export default BCMSImage;