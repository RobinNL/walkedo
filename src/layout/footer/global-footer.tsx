import Styles from './global-footer.module.scss';
import Image from 'next/image';
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./language-switcher";

export const GlobalFooter = () => {
    const t = useTranslations('footer');

    return (
        <footer className={Styles.footer}>
            <div className={Styles.contactBand}>
                <div className={Styles.contactPhoto}>
                    <Image src={'/images/portretten/hond-zonsopkomst-heide.webp'} fill={true}
                           sizes={'(min-width: 901px) 100vw, 1012px'} alt={t('contactImageAlt')}/>
                </div>
                <div className={Styles.contactShade} aria-hidden={true}></div>
                <div className={Styles.contactInner}>
                    <div className={Styles.contactContent}>
                        <h2 className={Styles.contactHeading}>{t('contactHeading')}</h2>
                        <div className={Styles.contactOptions}>
                            <Image src={'/images/whatsapp-walkedo-qr.png'} className={Styles.contactQr}
                                   width={168} height={168} alt={t('whatsappAlt')}/>
                            {/* A phone cannot scan the code on its own screen, hence the address beside it. */}
                            <a href={"mailto:woof@walkedo.com"} className={Styles.contactMail}>woof@walkedo.com</a>
                        </div>
                    </div>
                </div>
                <Image src={'/images/dog-silhouette/dog-silhouette-group.svg'} className={Styles.contactDogs}
                       width={640} height={262} alt={''}/>
            </div>

            <div className={Styles.footerWrapper}>

                <div>
                    <h3 className={Styles.footerHeading}>{t('certificates')}</h3>
                    <div className={Styles.footerCertificateArea}>
                        <a href={'https://groenenorm.nl'} target={'_blank'} rel={'noopener noreferrer'}
                           className={Styles.footerCertificate}>
                            <Image src={'/images/keurmerken/groene-norm-logo.png'} width={200} height={114}
                                   alt={t('certificateAlt.groeneNorm')}/>
                        </a>
                        <div className={Styles.footerCertificate}>
                            <Image src={'/images/keurmerken/puppy-culture.png'} width={200} height={156}
                                   alt={t('certificateAlt.puppyCulture')}/>
                        </div>
                        <div className={Styles.footerCertificate}>
                            <Image src={'/images/keurmerken/aeres.png'} width={200} height={60}
                                   alt={t('certificateAlt.aeres')}/>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className={Styles.footerHeading}>{t('details')}</h3>
                    <ul className={Styles.footerList}>
                        <li>
                            <p className={Styles.footerLabel}>{t('address')}</p>
                            <a target={'_blank'} rel={'noopener noreferrer'}
                               href={'https://www.google.nl/maps/place/Walkedo/@52.0084452,5.8862349,17z'}
                               className={Styles.footerValue}>Karmelitessenlaan 26, 6816PK Arnhem</a>
                        </li>
                        <li>
                            <p className={Styles.footerLabel}>{t('kvk')}</p>
                            <a href={"https://www.kvk.nl/bestellen/#/91522765000057195412"} target={'_blank'}
                               rel={'noopener noreferrer'}
                               className={Styles.footerValue}>91522765</a>
                        </li>
                        <li>
                            <p className={Styles.footerLabel}>{t('bank')}</p>
                            <p className={Styles.footerValue}>NL04 KNAB 0617 6989 37</p>
                        </li>
                        <li>
                            <p className={Styles.footerLabel}>{t('email')}</p>
                            <a href={"mailto:woof@walkedo.com"}
                               className={Styles.footerValue}>woof@walkedo.com</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className={Styles.footerHeading}>{t('links')}</h3>
                    <ul className={Styles.linksList}>
                        <li><Link href={'/uitlaatservice'}>{t('linkUitlaatservice')}</Link></li>
                        <li><Link href={'/opvang'}>{t('linkOpvang')}</Link></li>
                        <li><Link href={'/dagopvang'}>{t('linkDagopvang')}</Link></li>
                        <li><Link href={'/vrije-dagen'}>{t('linkFreeDays')}</Link></li>
                        <li><Link href={'/documenten'}>{t('linkDocumenten')}</Link></li>
                    </ul>
                    <LanguageSwitcher/>
                </div>

                <div>
                    <h3 className={Styles.footerHeading}>{t('follow')}</h3>
                    <ul className={Styles.socialMediaList}>
                        <li>
                            <a href={"https://www.instagram.com/walkedohus"} target={"_blank"}
                               rel={'noopener noreferrer'}>
                                <Image src={'/images/socials/instagram.svg'} width={56} height={56}
                                       alt={t('instagramAlt')}/>
                            </a>
                        </li>
                        <li>
                            <a href={"https://www.facebook.com/walkedo"} target={"_blank"}
                               rel={'noopener noreferrer'}>
                                <Image src={'/images/socials/facebook.svg'} width={56} height={56}
                                       alt={t('facebookAlt')}/>
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className={Styles.footerHeading}>{t('privacy')}</h3>
                    <p className={Styles.footerPrivacy}>{t('privacyText')}</p>
                </div>

            </div>

            <p className={Styles.photoCredit}>{t('photoCredit')}</p>
        </footer>
    )
}

export default GlobalFooter
