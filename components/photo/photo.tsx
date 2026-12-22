import Image from "next/image";
import Styles from "./photo.module.scss";

export interface PhotoProps {
    src: string;
    alt: string;
    /** Never leave this out of a `fill` image: without it the widest file loads. */
    sizes: string;
    /** Sets the height or aspect ratio; the photo fills whatever box this makes. */
    className?: string;
    /** CSS object-position, to keep the subject in the crop. */
    position?: string;
}

/**
 * A cropped photo that settles from slightly enlarged to its final size while it
 * scrolls into view.
 */
export const Photo = ({ src, alt, sizes, className, position }: PhotoProps) => (
    <div className={`${Styles.frame} ${className ?? ''}`}>
        <Image src={src} alt={alt} sizes={sizes} fill={true} className={Styles.photo}
               style={position ? { objectPosition: position } : undefined}/>
    </div>
);
