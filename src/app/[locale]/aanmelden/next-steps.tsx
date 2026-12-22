import Styles from "./aanmelden.module.scss";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { nextSteps, type SignupService } from "../../../../lib/signup-fields";

/** Where the link in a step's text goes, for the steps that have one. */
const STEP_LINKS: Record<string, string> = {
    documents: '/documenten',
    rules: '/opvang/voorwaarden',
};

/**
 * What happens after the form is sent. Every service has its own path, so this
 * follows the ticked boxes like the questions do; with more than one ticked, each
 * list gets the name of its service.
 */
export default function NextSteps({ services }: { services: SignupService[] }) {
    const t = useTranslations('signup');

    if (services.length === 0) return null;

    return (
        <section className={Styles.next}>
            <h2 className={Styles.nextHeading}>{t('next.heading')}</h2>
            {nextSteps(services).map(({ service, steps }) => (
                <div key={service} className={Styles.nextService}>
                    {services.length > 1 ? <h3>{t(`services.${service}.label`)}</h3> : null}
                    <ol className={Styles.nextList}>
                        {steps.map((step, index) => (
                            <li key={step}>
                                {steps.length > 1
                                    ? <span className={Styles.nextNumber} aria-hidden={true}>{index + 1}</span>
                                    : null}
                                <div>
                                    <h4>{t(`next.${service}.${step}.title`)}</h4>
                                    <p>
                                        {t.rich(`next.${service}.${step}.body`, {
                                            // In a new tab, so nobody loses a half-filled form.
                                            link: (chunks) => (
                                                <Link href={STEP_LINKS[step]} target={'_blank'}>{chunks}</Link>
                                            ),
                                        })}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            ))}
        </section>
    );
}
