'use client'

import { useTranslations } from "next-intl";
import Styles from "./signup-bar.module.scss";
import { usePathname } from "@/i18n/navigation";
import { WalkedoButtonLink } from "../../../components/button/button-link";
import { signupHref } from "../../../lib/navbar-items";

/**
 * The sign-up button on phones, always within reach at the bottom of the screen.
 * Without it the only way to sign up from a phone was inside the closed menu.
 *
 * Left out on the sign-up page itself, where it would only cover the form.
 */
export const SignupBar = () => {
    const t = useTranslations('nav');
    const pathname = usePathname();

    if (pathname === '/aanmelden') return null;

    return (
        <div className={Styles.bar}>
            <WalkedoButtonLink href={signupHref(pathname)} fullWidth={true} label={t('signup')}/>
        </div>
    );
};
