import { Link } from "@/i18n/navigation";
import Styles from "./action-link.module.scss";

/** Wide link to the page behind a home section. */
export const ActionLink = ({ href, label }: { href: string; label: string }) => (
    <Link href={href} className={Styles.link}>
        <span className={Styles.label}>{label}</span>
        <svg className={Styles.arrow} width="22" height="16" viewBox="0 0 22 16" fill="none"
             strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden={true}>
            <path d="M2 8h18M13 1.5L20 8l-7 6.5"/>
        </svg>
    </Link>
);
