import Styles from "./koda-logo.module.scss";
import { LOGO_FACETS } from "./logo-facets";

/**
 * The Walkedo logo, laid over the portrait of the dog it was drawn from: Koda. On
 * load it dissolves facet by facet into the real face; hovering brings it back.
 *
 * It only lands on the face at the right place over the right photo, see `.heroLogo`
 * in news.module.scss. Only use it on Koda: on another dog it reads as a different
 * logo.
 *
 * Purely decorative: the navbar carries the logo with its name. Visitors who asked
 * for less motion just see the photo.
 */
export const KodaLogo = ({ className }: { className?: string }) => (
    <div className={className} aria-hidden={true}>
        <svg className={Styles.logo} viewBox="0 0 398 419">
            <ellipse cx="198.9" cy="220.1" rx="195.5" ry="195.5" fill="#e7e8e9" stroke="#535151" strokeWidth="6.9"
                     style={{ '--d': '.9s' } as React.CSSProperties}/>
            {LOGO_FACETS.map(([path, fill, delay]) => (
                <path key={path} d={path} fill={fill} style={{ '--d': `${delay}s` } as React.CSSProperties}/>
            ))}
        </svg>
    </div>
);
