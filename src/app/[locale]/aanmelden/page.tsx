import React, { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import Styles from "./aanmelden.module.scss";
import SignupForm from "./signup-form";
import SignupFormFromLink from "./sign-up";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations('signup');

    return (
        <div className={'container'}>
            <div className={Styles.formWrapper}>
                <h1 className={Styles.formHeader}>{t('title')}</h1>
                <p className={Styles.formIntro}>{t('intro')}</p>

                {/*
                  * Reading ?service= needs the browser, so the HTML gets the
                  * fallback: the same form with nothing ticked. It is `inert`
                  * because it is replaced once the page is interactive, which
                  * would drop anything typed into it, and because submitting it
                  * without JavaScript would put the answers in the URL.
                  */}
                <Suspense fallback={<div inert><SignupForm initialServices={[]}/></div>}>
                    <SignupFormFromLink/>
                </Suspense>
            </div>
        </div>
    );
}
