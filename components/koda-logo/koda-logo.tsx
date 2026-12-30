import Styles from "./koda-logo.module.scss";
import { LOGO_FACETS } from "./logo-facets";

interface KodaLogoProps {
    className?: string;
    /**
     * What starts the dissolve: opening the page, or scrolling the logo through the
     * screen. Use `scroll` for anything that is not in the first screen, where the
     * effect would be over before anybody gets there.
     */
    trigger?: 'load' | 'scroll';
}

/**
 * The Walkedo logo, laid over the portrait of the dog it was drawn from: Koda. It
 * dissolves facet by facet into his face; hovering brings it back.
 *
 * Give it 62.73% of the width of `northern-inuit-koda-winterheide-staand.webp`, at
 * 18.94% from the left and 17.33% from the top, and it lands on his face. Only ever
 * use it on Koda: on another dog the facets read as a different logo.
 *
 * Purely decorative: the navbar carries the logo with its name. Visitors who asked
 * for less motion, and browsers that cannot tie an animation to scrolling, just see
 * the photo.
 */
export const KodaLogo = ({ className, trigger = 'load' }: KodaLogoProps) => (
    <div className={className} aria-hidden={true}>
        <svg className={`${Styles.logo} ${trigger === 'scroll' ? Styles.onScroll : Styles.onLoad}`}
             viewBox="0 0 398 419">
            <ellipse cx="198.9" cy="220.1" rx="195.5" ry="195.5" fill="#e7e8e9" stroke="#535151" strokeWidth="6.9"
                     style={{ '--d': .9 } as React.CSSProperties}/>
            {LOGO_FACETS.map(([path, fill, delay]) => (
                <path key={path} d={path} fill={fill} style={{ '--d': delay } as React.CSSProperties}/>
            ))}
        </svg>
    </div>
);
