import Styles from "@/app/[locale]/news/news.module.scss";
import { getImageProps } from "next/image";
import React from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArticlePreview } from "../../../../components/article-preview/article-preview";
import { KodaLogo } from "../../../../components/koda-logo/koda-logo";
import { getAllPosts } from "../../../../lib/blog-posts";
import { routing, type Locale } from "@/i18n/routing";

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

/**
 * The hero is two different crops of the same portrait, not one crop at two sizes,
 * so it needs a <picture>. No preload link either: that would fetch both.
 * `fetchPriority` puts the one that is used at the front of the queue.
 *
 * The widths in `sizes` follow those of `.heroStage`.
 */
function heroImage(alt: string) {
    const { props: { srcSet: wide, sizes: wideSizes } } = getImageProps({
        src: '/images/portretten/northern-inuit-koda-winterheide.webp',
        width: 1920, height: 1093, alt,
        sizes: '(min-width: 1920px) 1920px, (min-width: 1230px) 100vw, 1230px',
    });
    const { props: tall } = getImageProps({
        src: '/images/portretten/northern-inuit-koda-winterheide-staand.webp',
        width: 1080, height: 1994, alt,
        sizes: '(min-width: 380px) 100vw, 380px',
        loading: 'eager', fetchPriority: 'high',
    });
    return { wide, wideSizes, tall };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const locale = (await params).locale as Locale;
    setRequestLocale(locale);

    const t = await getTranslations('news');
    const posts = await getAllPosts(locale);
    const { wide, wideSizes, tall: { alt, ...tall } } = heroImage(t('heroAlt'));

    return (
        <main>
            <div className={Styles.hero}>
                <div className={Styles.heroStage}>
                    <picture>
                        <source media={'(min-width: 768px)'} srcSet={wide} sizes={wideSizes}/>
                        <img {...tall} alt={alt} className={Styles.heroPhoto}/>
                    </picture>
                    <KodaLogo className={Styles.heroLogo}/>
                </div>
            </div>
            <div className={'container'}>
                <h1 className={Styles.header}>{t('title')}</h1>
                <p className={Styles.mainHeroContentWrap}>{t('intro')}</p>
                {posts.length === 0
                    ? <p className={Styles.empty}>{t('empty')}</p>
                    : <div className={Styles.articleGrid}>
                        {posts.map((post) => <ArticlePreview post={post} key={post.slug}/>)}
                    </div>}
            </div>
        </main>
    );
}
