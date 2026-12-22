import { Link } from "@/i18n/navigation";
import Styles from './button.module.scss';

export interface ButtonLinkProps {
    href: string;
    label: string;
    fullWidth?: boolean;
    className?: string;
    onClick?: () => void;
}

/**
 * A link that looks like WalkedoButton. Use this instead of wrapping a button in
 * a link: a button inside a link is invalid HTML and gives keyboard users two
 * stops for one action.
 */
export const WalkedoButtonLink = ({ href, label, fullWidth, className, onClick }: ButtonLinkProps) => (
    <Link href={href} onClick={onClick}
          className={`${Styles.button} ${fullWidth ? Styles.fullWidthButton : ''} ${className ?? ''}`}>
        {label}
    </Link>
);
