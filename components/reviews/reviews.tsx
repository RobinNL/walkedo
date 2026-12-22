import { useTranslations } from "next-intl";
import Styles from "./reviews.module.scss";

/** Keys into `reviews.items` in the message catalogues. */
export type ReviewKey = "floef" | "huub" | "jacco";

export interface ReviewsProps {
    items: readonly ReviewKey[];
    className?: string;
}

/**
 * Client reviews. The Dutch texts are exactly what the clients wrote; the
 * English catalogue holds translations and carries a note that says so.
 */
export const Reviews = ({ items, className }: ReviewsProps) => {
    const t = useTranslations('reviews');

    return (
        <div className={className}>
            {items.map((item) => (
                <figure className={Styles.review} key={item}>
                    <blockquote className={Styles.text}>{t(`items.${item}.text`)}</blockquote>
                    <figcaption className={Styles.author}>{t(`items.${item}.author`)}</figcaption>
                </figure>
            ))}
            {t.has('note') ? <p className={Styles.note}>{t('note')}</p> : null}
        </div>
    );
};
