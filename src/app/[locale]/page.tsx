import Image from "next/image";
import Styles from "./page.module.scss";
import React from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

/**
 * `.serviceSectionImageRow` stacks full-width on mobile and becomes three
 * columns at 768px (`.serviceSectionImage { width: 33.3% }`), so that is what
 * the browser needs to be told. Without a `sizes`, next/image assumes 100vw for
 * every `fill` image and picks the widest rung on the deviceSizes ladder --
 * which is how the home page came to ship 9.3 MB of photos.
 */
const SERVICE_ROW_SIZES = '(min-width: 768px) 33vw, 100vw';

// Measured before/after at 1440px: production picked the 3840 variant for a
// 500px-wide box; with this `sizes` the browser picks 1080 for the same box.
//
// The `objectFit`/`objectPosition` props on these images were also moved into
// `style`. That part is cosmetic, not a fix: next/image folds those legacy
// props into the inline style anyway, and the emitted style attribute is
// byte-identical before and after. `style` is simply the documented spelling.

/** `.northernInuitDogImage` is a full-bleed band inside a black backdrop. */
const CASTING_BAND_SIZES = '100vw';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations('home');

    return (
        <div>
            <div className={Styles.heroImage}>
                {/*
                  * The still image that shows until the video plays. It is the
                  * largest element on the page, so how fast it arrives is how
                  * fast the page feels. It sits behind the video instead of in
                  * its `poster` attribute, because a poster is one file for every
                  * screen and cannot go to the front of the queue. A video
                  * without a poster is transparent until its first frame.
                  *
                  * Pre-sized files rather than next/image, so the first visitor
                  * after a deploy does not wait for the optimizer.
                  */}
                <picture>
                    <source media="(max-width: 767px)" srcSet="/images/walking-dogs-hero-poster-800.webp"/>
                    <img className={Styles.heroPoster} alt="" fetchPriority="high"
                         src="/images/walking-dogs-hero-poster-1280.webp" width={1280} height={918}/>
                </picture>
                {/*
                  * preload="metadata" rather than "auto": the browser fetches
                  * enough to size the element and then streams on play, instead of
                  * pulling the whole file before first paint.
                  *
                  * The browser takes the first source it can play: AV1, smaller
                  * on phones, then HEVC for iPhones without AV1, then the H.264
                  * original for everything else.
                  */}
                <video playsInline={true}
                       className={Styles.heroVideo} controls={false} controlsList={"nodownload"} loop={true}
                       muted={true} preload="metadata" autoPlay={true}>
                    <source src="/videos/walkedo-intro-720-av1.mp4" media="(min-width: 768px)"
                            type='video/mp4; codecs="av01.0.05M.10"'/>
                    <source src="/videos/walkedo-intro-540-av1.mp4"
                            type='video/mp4; codecs="av01.0.04M.10"'/>
                    <source src="/videos/walkedo-intro-540-hevc.mp4" media="(max-width: 767px)"
                            type='video/mp4; codecs="hvc1.1.6.L90.B0"'/>
                    <source src="/videos/walkedo-intro.mp4" type="video/mp4"/>
                </video>
            </div>
            <div className={Styles.heroSignupBtn}>
                <div className={Styles.heroSignupInner}>
                    <p className={Styles.heroSignupTitle}>{t('heroTitle')}</p>
                    <p className={Styles.heroSignupDescription}>{t('heroDescription')}</p>
                    <div className={Styles.heroSignupIconWrapper}>
                        <Image className={Styles.heroSignupIconIcon} alt={t('scrollAlt')}
                               src={'/fonts/icons/chevron-down.svg'} width={30} height={30}/>
                        <Image className={`${Styles.heroSignupIconIcon} ${Styles.heroSignupIconIconBottom}`}
                               alt={t('scrollAlt')}
                               src={'/fonts/icons/chevron-down.svg'} width={30} height={30}/>
                    </div>
                </div>
            </div>
            <div className={Styles.pageContainer}>
                <div className={Styles.container}>

                    <h1 className={Styles.indexHeader}>{t('title')}</h1>

                    <p className={Styles.indexDescriptionWrapper}>{t('intro')}</p>

                </div>

                <div className={Styles.container}>
                    <div className={Styles.serviceSection}>
                        <div className={Styles.serviceTextSection}>
                            <div className={Styles.indexServiceDescription}>
                                <h2 className={Styles.serviceHeader}>{t('uitlaatservice.heading')}</h2>
                                <h3>{t('uitlaatservice.subheading')}</h3>

                                <p>{t('uitlaatservice.body')}</p>
                                <Link className={Styles.learnMoreLink} href={'/uitlaatservice'}>
                                    <span className={Styles.learnMoreLinkText}>
                                        {t('uitlaatservice.cta')}
                                    </span>
                                    <Image alt={t('arrowAlt')} className={Styles.learnMoreLinkIcon}
                                           src={'/fonts/icons/arrow-right.svg'} height={20} width={20}/>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={Styles.serviceSectionImageRow}>
                    <div className={Styles.serviceSectionImage}>
                        <Image fill={true}
                               sizes={SERVICE_ROW_SIZES}
                               style={{ objectFit: 'cover', objectPosition: '50% 30%' }}
                               src={'/images/uitlaatservice/uitlaatservice-arnhem-1.webp'}
                               alt={t('uitlaatservice.imageAlt.1')}/>
                    </div>
                    <div className={Styles.serviceSectionImage}>
                        <Image fill={true}
                               sizes={SERVICE_ROW_SIZES}
                               style={{ objectFit: 'cover' }}
                               src={'/images/uitlaatservice/uitlaatservice-arnhem-2.webp'}
                               alt={t('uitlaatservice.imageAlt.2')} className={Styles.serviceSectionImage}/>
                    </div>
                    <div className={Styles.serviceSectionImage}>
                        <Image fill={true}
                               sizes={SERVICE_ROW_SIZES}
                               style={{ objectFit: 'cover' }}
                               src={'/images/uitlaatservice/uitlaatservice-arnhem-3.webp'}
                               alt={t('uitlaatservice.imageAlt.3')} className={Styles.serviceSectionImage}/>
                    </div>
                </div>

                <div className={Styles.container}>
                    <div className={Styles.serviceSection}>
                        <div className={Styles.serviceTextSection}>
                            <div className={Styles.indexServiceDescription}>
                                <h2 className={Styles.serviceHeader}>{t('opvang.heading')}</h2>
                                <h3>{t('opvang.subheading')}</h3>

                                <p className={Styles.serviceTextBlock}>{t('opvang.body')}</p>
                                <Link className={Styles.learnMoreLink} href={'/opvang'}>
                                     <span className={Styles.learnMoreLinkText}>
                                        {t('opvang.cta')}
                                    </span>
                                    <Image className={Styles.learnMoreLinkIcon} src={'/fonts/icons/arrow-right.svg'}
                                           alt={t('arrowAlt')} height={20} width={20}/>
                                </Link>
                                <Link className={Styles.learnMoreLink} href={'/dagopvang'}>
                                     <span className={Styles.learnMoreLinkText}>
                                        {t('opvang.dagOpvangCta')}
                                    </span>
                                    <Image className={Styles.learnMoreLinkIcon} src={'/fonts/icons/arrow-right.svg'}
                                           alt={t('arrowAlt')} height={20} width={20}/>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={Styles.serviceSectionImageRow}>
                    <div className={Styles.serviceSectionImage}>
                        <Image fill={true}
                               sizes={SERVICE_ROW_SIZES}
                               style={{ objectFit: 'cover', objectPosition: '50% 40%' }}
                               src={'/images/opvang/opvang-1.webp'}
                               alt={t('opvang.imageAlt.1')}/>
                    </div>
                    <div className={Styles.serviceSectionImage}>
                        <Image fill={true}
                               sizes={SERVICE_ROW_SIZES}
                               style={{ objectFit: 'cover', objectPosition: '60% 50%' }}
                               src={'/images/opvang/opvang-2.webp'}
                               alt={t('opvang.imageAlt.2')} className={Styles.serviceSectionImage}/>
                    </div>
                    <div className={Styles.serviceSectionImage}>
                        <Image fill={true}
                               sizes={SERVICE_ROW_SIZES}
                               style={{ objectFit: 'cover', objectPosition: '50% 50%' }}
                               src={'/images/opvang/opvang-3.webp'}
                               alt={t('opvang.imageAlt.3')} className={Styles.serviceSectionImage}/>
                    </div>
                </div>

                <div className={Styles.container}>
                    <div className={Styles.serviceSection}>
                        <div className={Styles.serviceTextSection}>
                            <div className={Styles.indexServiceDescription}>
                                <h2 className={Styles.serviceHeader}>{t('northernInuit.heading')}</h2>
                                <h3>{t('northernInuit.subheading')}</h3>

                                <p className={Styles.serviceTextBlock}>{t('northernInuit.body')}</p>
                                <Link className={Styles.learnMoreLink} href={'/northern-Inuit-dog'}>
                                     <span className={Styles.learnMoreLinkText}>
                                        {t('northernInuit.cta')}
                                    </span>
                                    <Image className={Styles.learnMoreLinkIcon} src={'/fonts/icons/arrow-right.svg'}
                                           alt={t('arrowAlt')} height={20} width={20}/>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>


                <div className={Styles.container}>
                    <div className={Styles.serviceSection}>
                        <div className={Styles.serviceTextSection}>
                            <div className={Styles.indexServiceDescription}>
                                <h2 className={Styles.serviceHeader}>{t('casting.heading')}</h2>
                                <h3>{t('casting.subheading')}</h3>

                                <p className={Styles.serviceTextBlock}>{t('casting.body')}</p>
                                <Link className={Styles.learnMoreLink} href={'/casting'}>
                                    <span className={Styles.learnMoreLinkText}>
                                        {t('casting.cta')}
                                    </span>
                                    <Image className={Styles.learnMoreLinkIcon} src={'/fonts/icons/arrow-right.svg'}
                                           alt={t('arrowAlt')} height={20} width={20}/>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={Styles.castingImageBackdrop}>
                <div className={Styles.northernInuitDogImage}>
                    {/*
                      * Dropped an `objectFit={'fit'}` prop from here. `fit` is
                      * not a valid CSS object-fit value, so it computed to the
                      * default `fill` and dropping it changes nothing --
                      * verified, the element still computes to `fill`.
                      *
                      * (next/image does still honour `objectFit`/`objectPosition`
                      * as legacy props -- get-img-props.js destructures them and
                      * folds them into the inline style. They are not dead
                      * props. `style` is just the documented modern spelling.)
                      */}
                    <Image fill={true}
                           sizes={CASTING_BAND_SIZES}
                           src={'/images/casting/koda-casting-highfive.webp'}
                           alt={t('castingImageAlt')}/>
                </div>
            </div>
            <p className={Styles.expoLink}>
                {t.rich('expo', {
                    link: (chunks) => <Link href={'/casting'}>{chunks}</Link>,
                })}
            </p>

        </div>
    );
}
