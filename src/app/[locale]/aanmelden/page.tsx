import Image from "next/image";
import React, { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Styles from "./aanmelden.module.scss";
import SignupPage from "./sign-up";
import type { Locale } from "@/i18n/routing";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations('signup');

    return (
        <div className={Styles.layout}>
            {/* As tall as the form, so the photo inside can stay in view while scrolling. */}
            <div>
                <div className={Styles.photo}>
                    <Image src={'/images/portretten/kennismaking-hond-rode-mantel.webp'} alt={t('imageAlt')}
                           fill={true} sizes={'(min-width: 1001px) 42vw, 100vw'}
                           loading={'eager'} fetchPriority={'high'}/>
                </div>
            </div>
            <div className={Styles.content}>
                <div className={Styles.formWrapper}>
                    <h1 className={Styles.formHeader}>{t('title')}</h1>
                    {/*
                      * The form reads ?service=, which only exists in the
                      * browser, so the prerendered page stops at the introduction.
                      * The placeholder keeps the footer from jumping when the
                      * form arrives.
                      */}
                    <Suspense fallback={
                        <>
                            <p className={Styles.formIntro}>{t('intro')}</p>
                            <div className={Styles.formPlaceholder}></div>
                        </>
                    }>
                        <SignupPage/>
                    </Suspense>
                </div>
            </div>
        </div>
    );
}
