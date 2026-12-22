import Image from "next/image";
import Styles from "./page-hero.module.scss";

export interface PageHeroProps {
    src: string;
    alt: string;
    /** Height of the photo, and any page-specific layer on top of it. */
    className?: string;
    /** CSS object-position on wide screens. */
    position?: string;
    /** The same for narrow screens, where far less of the photo's width fits. */
    positionSmall?: string;
    children?: React.ReactNode;
}

/**
 * Full-width photo at the top of a page, running under the translucent navbar
 * and fading into the page background.
 */
export const PageHero = ({ src, alt, className, position = '50% 50%', positionSmall, children }: PageHeroProps) => (
    <div className={`${Styles.hero} ${className ?? ''}`}
         style={{
             '--hero-position': position,
             '--hero-position-small': positionSmall ?? position,
         } as React.CSSProperties}>
        <Image src={src} alt={alt} sizes={'100vw'} fill={true} loading={'eager'} fetchPriority={'high'}
               className={Styles.photo}/>
        {children}
    </div>
);
