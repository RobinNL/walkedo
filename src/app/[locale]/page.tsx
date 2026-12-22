import { getImageProps } from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Styles from "./page.module.scss";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { ActionLink } from "../../../components/action-link/action-link";
import { WalkedoButtonLink } from "../../../components/button/button-link";
import { KodaLogo } from "../../../components/koda-logo/koda-logo";
import { Photo } from "../../../components/photo/photo";
import { Reviews } from "../../../components/reviews/reviews";

/**
 * The hero is two different crops of the same portrait, not one crop at two
 * sizes, so it needs a <picture>. No preload link either: that would fetch both.
 * `fetchPriority` puts the one that is used at the front of the queue.
 *
 * The widths in `sizes` are the minimum widths of `.heroStage`, which never gets
 * narrower than that so his face stays large enough for the logo to land on.
 */
function heroImage(alt: string) {
    const { props: { srcSet: wide, sizes: wideSizes } } = getImageProps({
        src: '/images/portretten/northern-inuit-koda-winterheide.webp',
        width: 1920, height: 1093, alt,
        sizes: '(min-width: 1511px) 100vw, 1511px',
    });
    const { props: tall } = getImageProps({
        src: '/images/portretten/northern-inuit-koda-winterheide-staand.webp',
        width: 1080, height: 1994, alt,
        sizes: '(min-width: 440px) 100vw, 440px',
        loading: 'eager', fetchPriority: 'high',
    });
    return { wide, wideSizes, tall };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations('home');
    const nav = await getTranslations('nav');

    const { wide, wideSizes, tall } = heroImage(t('heroAlt'));

    return (
        <>
            <section className={Styles.hero}>
                <div className={Styles.heroStage}>
                    <picture>
                        <source media={'(min-width: 768px)'} srcSet={wide} sizes={wideSizes}/>
                        {/* eslint-disable-next-line jsx-a11y/alt-text -- the alt is in `tall` */}
                        <img {...tall} className={Styles.heroPhoto}/>
                    </picture>
                    <KodaLogo className={Styles.heroLogo}/>
                </div>
                <div className={Styles.heroMist} aria-hidden={true}></div>
                <div className={Styles.heroShade} aria-hidden={true}></div>
                <div className={Styles.heroText}>
                    <p className={Styles.heroTitle}>{t('heroTitle')}</p>
                    <p className={Styles.heroDescription}>{t('heroDescription')}</p>
                    <WalkedoButtonLink href={'/aanmelden?service=uitlaten'} label={nav('signup')}
                                       className={Styles.heroSignup}/>
                    <a href={'#diensten'} className={Styles.heroScroll} aria-label={t('scrollLabel')}>
                        <svg width="28" height="34" viewBox="0 0 28 34" fill="none" stroke="#fff" strokeWidth="2.5"
                             strokeLinecap="round" strokeLinejoin="round" aria-hidden={true}>
                            <path d="M4 5l10 10L24 5M4 18l10 10 10-10"/>
                        </svg>
                    </a>
                </div>
            </section>

            <section id={'diensten'} className={Styles.intro}>
                <div className={Styles.introText}>
                    <h1 className={Styles.introTitle}>{t('title')}</h1>
                    <p className={Styles.introBody}>{t('intro')}</p>
                </div>
                <Photo src={'/images/portretten/hond-neus-aan-neus-ochtendlicht.webp'}
                       alt={t('introImageAlt')}
                       sizes={'(min-width: 901px) 57vw, 100vw'}
                       className={Styles.introPhoto}/>
            </section>

            <section className={Styles.reviews}>
                <Photo src={'/images/uitlaatservice/hondenuitlaatservice-arnhem-groep.webp'}
                       alt={t('reviews.imageAlt')}
                       sizes={'(min-width: 1440px) 840px, (min-width: 901px) 65vw, 140vw'}
                       position={'48% 50%'}
                       className={Styles.reviewsPhoto}/>
                <div>
                    <h2 className={Styles.reviewsTitle}>{t('reviews.heading')}</h2>
                    <Reviews items={['floef', 'huub', 'jacco']}/>
                </div>
            </section>

            <section className={Styles.walking}>
                <Photo src={'/images/portretten/hond-zandpad-heide.webp'}
                       alt={t('uitlaatservice.imageAlt.path')}
                       sizes={'100vw'} position={'50% 60%'}
                       className={Styles.walkingPhoto}/>
                <div className={Styles.walkingRow}>
                    <div className={Styles.walkingPair}>
                        <Photo src={'/images/uitlaatservice/honden-uitlaten-arnhem-10.webp'}
                               alt={t('uitlaatservice.imageAlt.group')}
                               sizes={'(min-width: 901px) 30vw, 60vw'}
                               className={Styles.walkingPairPhoto}/>
                        <Photo src={'/images/uitlaatservice/honden-uitlaten-arnhem-7.webp'}
                               alt={t('uitlaatservice.imageAlt.ball')}
                               sizes={'(min-width: 901px) 22vw, 40vw'} position={'50% 25%'}
                               className={Styles.walkingPairPhoto}/>
                    </div>
                    <div className={Styles.walkingPanel}>
                        <h2 className={Styles.serviceTitle}>{t('uitlaatservice.heading')}</h2>
                        <h3 className={Styles.serviceSubtitle}>{t('uitlaatservice.subheading')}</h3>
                        <p className={Styles.serviceBody}>{t('uitlaatservice.body')}</p>
                        <div className={Styles.serviceLinks}>
                            <ActionLink href={'/uitlaatservice'} label={t('uitlaatservice.cta')}/>
                        </div>
                    </div>
                </div>
            </section>

            <section className={Styles.boarding}>
                <div className={Styles.waterBand}>
                    <div className={Styles.waterStage}>
                        <Photo src={'/images/portretten/hond-drinkt-vijver-sonsbeek-arnhem.webp'}
                               alt={t('opvang.imageAlt.water')}
                               sizes={'(min-width: 1525px) 100vw, (min-width: 1180px) 1525px, 150vw'}
                               className={Styles.waterPhoto}/>
                        <div className={Styles.ripples} aria-hidden={true}><i></i><i></i><i></i></div>
                    </div>
                    <div className={Styles.waterShade} aria-hidden={true}></div>
                    <div className={Styles.waterText}>
                        <div className={Styles.waterTextInner}>
                            <h2 className={Styles.serviceTitle}>{t('opvang.heading')}</h2>
                            <h3 className={Styles.serviceSubtitle}>{t('opvang.subheading')}</h3>
                            <p className={Styles.serviceBody}>{t('opvang.body')}</p>
                            <div className={Styles.serviceLinks}>
                                <ActionLink href={'/opvang'} label={t('opvang.cta')}/>
                                <ActionLink href={'/dagopvang'} label={t('opvang.dagOpvangCta')}/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={Styles.boardingPhotos}>
                    <Photo src={'/images/opvang/hond-slaapt-dagopvang-arnhem.webp'}
                           alt={t('opvang.imageAlt.sofa')}
                           sizes={'(min-width: 768px) 50vw, 100vw'}
                           className={Styles.boardingPhoto}/>
                    <Photo src={'/images/opvang/opvang-1.jpg'}
                           alt={t('opvang.imageAlt.collie')}
                           sizes={'(min-width: 768px) 25vw, 50vw'} position={'50% 48%'}
                           className={Styles.boardingPhoto}/>
                    <Photo src={'/images/opvang/opvang-3.jpg'}
                           alt={t('opvang.imageAlt.garden')}
                           sizes={'(min-width: 768px) 25vw, 50vw'} position={'50% 78%'}
                           className={Styles.boardingPhoto}/>
                </div>
            </section>

            <section className={Styles.kennel}>
                <Photo src={'/images/portretten/northern-inuit-keien-sonsbeek-arnhem.webp'}
                       alt={t('northernInuit.imageAlt')}
                       sizes={'(min-width: 1500px) 100vw, (min-width: 901px) 1500px, 180vw'}
                       position={'60% 20%'}
                       className={Styles.kennelPhoto}/>
                <div className={Styles.kennelShade} aria-hidden={true}></div>
                <div className={Styles.kennelText}>
                    <div>
                        <h2 className={Styles.featureTitle}>{t('northernInuit.heading')}</h2>
                        <h3 className={Styles.serviceSubtitle}>{t('northernInuit.subheading')}</h3>
                    </div>
                    <div>
                        <p className={Styles.kennelBody}>{t('northernInuit.body')}</p>
                        <div className={Styles.serviceLinks}>
                            <ActionLink href={'/northern-Inuit-dog'} label={t('northernInuit.cta')}/>
                        </div>
                    </div>
                </div>
            </section>

            <section className={Styles.casting}>
                <div className={Styles.castingRow}>
                    <Photo src={'/images/portretten/wolf-hond-studio-poot.webp'}
                           alt={t('casting.imageAlt.paw')}
                           sizes={'(min-width: 1600px) 800px, (min-width: 901px) 50vw, 100vw'}
                           position={'50% 8%'}
                           className={Styles.castingStudio}/>
                    <div className={Styles.castingText}>
                        <h2 className={Styles.featureTitle}>{t('casting.heading')}</h2>
                        <h3 className={Styles.serviceSubtitle}>{t('casting.subheading')}</h3>
                        <p className={Styles.serviceBody}>{t('casting.body')}</p>
                        <div className={Styles.serviceLinks}>
                            <ActionLink href={'/casting'} label={t('casting.cta')}/>
                        </div>
                    </div>
                </div>
                <div className={Styles.castingPhotos}>
                    <Photo src={'/images/portretten/hond-omhelzing-rode-mantel.webp'}
                           alt={t('casting.imageAlt.cloak')}
                           sizes={'(min-width: 641px) 36vw, 100vw'} position={'50% 62%'}
                           className={Styles.castingPhotoTall}/>
                    <figure className={Styles.castingExpo}>
                        <Photo src={'/images/casting/koda-casting-highfive.jpg'}
                               alt={t('castingImageAlt')}
                               sizes={'(min-width: 641px) 64vw, 110vw'} position={'50% 60%'}
                               className={Styles.castingPhotoWide}/>
                        <figcaption>
                            {t.rich('expo', {
                                link: (chunks) => <Link href={'/casting'}>{chunks}</Link>,
                            })}
                        </figcaption>
                    </figure>
                </div>
            </section>
        </>
    );
}
