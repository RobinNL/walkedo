'use client';
import Image from "next/image";
import Styles from "./casting.module.scss";
import { WalkedoButton } from "../../../../components/button/button";
import { Carousel } from "../../../../components/carousel/carousel";
import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const CAROUSEL_IMAGES = [
    { src: '/images/casting/koda-wolf-casting-walk.webp', key: 'walk' },
    { src: '/images/casting/koda-northern-inuit-highfive.webp', key: 'highfive' },
    { src: '/images/casting/koda-portret-wegkijkend.webp', key: 'portrait' },
    { src: '/images/casting/roodkapje-koda-samensmelting.webp', key: 'together' },
    { src: '/images/casting/northern-inuit-wolf-casting-solo-portret.webp', key: 'solo' },
];

const EXPEDITION_IMAGES = [
    { src: '/images/casting/expedition-nature-2026/koda-herfstbos-rotsen.webp', key: 'autumn' },
    { src: '/images/casting/expedition-nature-2026/koda-drinkt-vijver.webp', key: 'drinking' },
    { src: '/images/casting/expedition-nature-2026/koda-keien-herfst.webp', key: 'boulders' },
    { src: '/images/casting/expedition-nature-2026/koda-rotsen-vijver.webp', key: 'pond' },
    { src: '/images/casting/expedition-nature-2026/koda-rotswand.webp', key: 'cliff' },
];

/** One entry per slide. The two portrait photos share a slide. */
const EDE_SLIDES = [
    [{ src: '/images/casting/ede-2026/koda-zonsopkomst-heide.webp', key: 'sunrise' }],
    [{ src: '/images/casting/ede-2026/koda-neus-aan-neus.webp', key: 'nose' }],
    [{ src: '/images/casting/ede-2026/koda-zandpad-rijp.webp', key: 'path' }],
    [{ src: '/images/casting/ede-2026/koda-portret-heide.webp', key: 'portrait' }],
    [
        { src: '/images/casting/ede-2026/koda-rode-mantel.webp', key: 'hands' },
        { src: '/images/casting/ede-2026/koda-rode-mantel-kus.webp', key: 'kiss' },
    ],
    [{ src: '/images/casting/ede-2026/koda-winterheide.webp', key: 'heather' }],
];

export default function Page() {
    const t = useTranslations('casting');


    return (
        <div className={Styles.page}>
            <div className={Styles.hero}>
                <div className={Styles.heroText}>
                    <h1 className={Styles.header}>{t('title')}</h1>
                    <h2 className={Styles.subHeader}>{t('subtitle')}</h2>
                    <p>{t('body1')}</p>
                    <p>{t('body2')}</p>
                    <Link href={'/aanmelden?service=casting'} className={Styles.signupBtn}>
                        <WalkedoButton label={t('cta')}/>
                    </Link>
                </div>
                <div className={Styles.heroPhoto}>
                    <Image priority fetchPriority='high' fill={true} alt={t('heroAlt')}
                           sizes={'(min-width: 1600px) 800px, (min-width: 901px) 50vw, 100vw'}
                           src={'/images/portretten/wolf-hond-studio-portret.webp'}/>
                </div>
            </div>
            <div className={Styles.carouselBanner}>
                <div className={Styles.expoWrapper}>
                    <h4 className={Styles.expoTitle}>{t('expoTitle')}</h4>
                    <div className={Styles.expoArtistRow}>
                        <p className={Styles.expoArtist}>{t('artist')}: <a target={'_blank'}
                                                                           rel={'noopener noreferrer'}
                                                                           href={'https://www.instagram.com/jose_ter_haar'}>José
                            ter Haar</a></p>
                        <p className={Styles.expoArtist}>{t('photographer')}: <a target={'_blank'}
                                                                                 rel={'noopener noreferrer'}
                                                                                 href={'https://www.instagram.com/cameragijs'}>Camera
                            Gijs</a></p>
                        <p className={Styles.expoArtist}>{t('model')}: <a target={'_blank'}
                                                                          rel={'noopener noreferrer'}
                                                                          href={'https://www.instagram.com/suzevantende'}>Suze
                            van ‘t Ende</a> & <Link href={'/northern-Inuit-dog'}>Koda</Link></p>
                    </div>
                </div>
                <Carousel
                    autoPlaySpeed={7000}
                    label={t('carouselLabel')}
                    previousLabel={t('carouselPrevious')}
                    nextLabel={t('carouselNext')}
                    slides={CAROUSEL_IMAGES.map((image) => ({
                        key: image.key,
                        node: (
                            <div className={Styles.carouselImage}>
                                <Image src={image.src} fill={true}
                                       sizes={'(min-width: 1024px) 33vw, (min-width: 600px) 50vw, 100vw'}
                                       alt={t(`carouselAlt.${image.key}`)}/>
                            </div>
                        ),
                    }))}
                />
            </div>
            <div className={Styles.carouselBanner}>
                <div className={Styles.expoWrapper}>
                    <h4 className={Styles.expoTitle}>{t('expeditionTitle')}</h4>
                    <div className={Styles.expoArtistRow}>
                        <p className={Styles.expoArtist}>
                            {t('model')}: <Link href={'/northern-Inuit-dog'}>Koda</Link>
                        </p>
                    </div>
                </div>
                <Carousel
                    wide
                    autoPlaySpeed={7000}
                    label={t('expeditionLabel')}
                    previousLabel={t('carouselPrevious')}
                    nextLabel={t('carouselNext')}
                    slides={EXPEDITION_IMAGES.map((image) => ({
                        key: image.key,
                        node: (
                            <div className={Styles.expeditionImage}>
                                <Image src={image.src} fill={true}
                                       sizes={'(min-width: 1024px) 60vw, (min-width: 600px) 80vw, 100vw'}
                                       alt={t(`expeditionAlt.${image.key}`)}/>
                            </div>
                        ),
                    }))}
                />
            </div>
            <div className={Styles.carouselBanner}>
                <div className={Styles.expoWrapper}>
                    <h4 className={Styles.expoTitle}>{t('edeTitle')}</h4>
                    <div className={Styles.expoArtistRow}>
                        <p className={Styles.expoArtist}>{t('photographer')}: <a target={'_blank'}
                                                                                 rel={'noopener noreferrer'}
                                                                                 href={'https://eeveonfotografie.nl/'}>Eeveon
                            fotografie</a></p>
                        <p className={Styles.expoArtist}>
                            {t('model')}: <Link href={'/northern-Inuit-dog'}>Koda</Link>
                        </p>
                    </div>
                </div>
                <Carousel
                    wide
                    autoPlaySpeed={7000}
                    label={t('edeLabel')}
                    previousLabel={t('carouselPrevious')}
                    nextLabel={t('carouselNext')}
                    slides={EDE_SLIDES.map((photos) => ({
                        key: photos[0].key,
                        node: (
                            <div className={Styles.edeSlide}>
                                {photos.map((photo) => (
                                    <div className={Styles.edePhoto} key={photo.key}>
                                        <Image src={photo.src} fill={true}
                                               sizes={photos.length > 1
                                                   ? '(min-width: 1024px) 30vw, (min-width: 600px) 40vw, 50vw'
                                                   : '(min-width: 1024px) 60vw, (min-width: 600px) 80vw, 100vw'}
                                               alt={t(`edeAlt.${photo.key}`)}/>
                                    </div>
                                ))}
                            </div>
                        ),
                    }))}
                />
            </div>
        </div>
    );
}
