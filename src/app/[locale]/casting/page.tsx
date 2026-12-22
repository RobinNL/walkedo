import Image from "next/image";
import Styles from "./casting.module.scss";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WalkedoButtonLink } from "../../../../components/button/button-link";
import { Carousel } from "../../../../components/carousel/carousel";
import { Photo } from "../../../../components/photo/photo";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const CAROUSEL_IMAGES = [
    { src: '/images/casting/koda-wolf-casting-walk.jpg', key: 'walk' },
    { src: '/images/casting/koda-northerninuit-highfive hond-3.jpg', key: 'highfive' },
    { src: '/images/casting/koda-portret-wegkijkend.jpg', key: 'portrait' },
    { src: '/images/casting/roodkapje-koda-samensmelting.jpg', key: 'together' },
    { src: '/images/casting/northern-inuit-wolf-casting-solo-portret.jpg', key: 'solo' },
];

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations('casting');

    return (
        <div className={Styles.page}>
            <section className={Styles.hero}>
                <div className={Styles.heroText}>
                    <h1 className={Styles.header}>{t('title')}</h1>
                    <h2 className={Styles.subHeader}>{t('subtitle')}</h2>
                    <p>{t('body1')}</p>
                    <WalkedoButtonLink href={'/aanmelden?service=casting'} label={t('cta')}/>
                </div>
                <div className={Styles.heroPhoto}>
                    <Image src={'/images/portretten/wolf-hond-studio-portret.webp'} alt={t('heroAlt')} fill={true}
                           sizes={'(min-width: 1600px) 800px, (min-width: 901px) 50vw, 100vw'}
                           loading={'eager'} fetchPriority={'high'}/>
                </div>
            </section>

            <section className={Styles.shoot}>
                <div className={Styles.shootRow}>
                    <Photo src={'/images/portretten/hond-neus-aan-neus-ochtendlicht.webp'}
                           alt={t('imageAlt.nose')}
                           sizes={'(min-width: 1440px) 756px, (min-width: 901px) 55vw, 100vw'}
                           className={Styles.shootPhoto}/>
                    <p className={Styles.shootText}>{t('body2')}</p>
                </div>
                <div className={Styles.shootPhotos}>
                    <Photo src={'/images/portretten/kennismaking-hond-rode-mantel.webp'}
                           alt={t('imageAlt.hand')}
                           sizes={'(min-width: 901px) 25vw, 50vw'} position={'50% 66%'}/>
                    <Photo src={'/images/portretten/hond-omhelzing-rode-mantel.webp'}
                           alt={t('imageAlt.embrace')}
                           sizes={'(min-width: 901px) 25vw, 50vw'} position={'50% 58%'}/>
                    <Photo src={'/images/portretten/hond-rust-heide-rode-mantel.webp'}
                           alt={t('imageAlt.rest')}
                           sizes={'(min-width: 901px) 54vw, 100vw'} position={'50% 62%'}/>
                </div>
            </section>

            <section className={Styles.expo}>
                <div className={Styles.expoWrapper}>
                    <h2 className={Styles.expoTitle}>{t('expoTitle')}</h2>
                    <div className={Styles.expoArtistRow}>
                        <p>{t('artist')}: <a target={'_blank'} rel={'noopener noreferrer'}
                                             href={'https://www.instagram.com/jose_ter_haar'}>José ter Haar</a></p>
                        <p>{t('photographer')}: <a target={'_blank'} rel={'noopener noreferrer'}
                                                   href={'https://www.instagram.com/cameragijs'}>Camera Gijs</a></p>
                        <p>{t('model')}: <a target={'_blank'} rel={'noopener noreferrer'}
                                            href={'https://www.instagram.com/suzevantende'}>Suze van ‘t
                            Ende</a> & <Link href={'/northern-Inuit-dog'}>Koda</Link></p>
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
            </section>
        </div>
    );
}
