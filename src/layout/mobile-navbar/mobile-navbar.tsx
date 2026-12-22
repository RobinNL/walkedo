'use client'

import Styles from './mobile-navbar.module.scss';
import Image from 'next/image';
import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { WalkedoButtonLink } from "../../../components/button/button-link";
import { NavbarItems, signupHref } from "../../../lib/navbar-items";
import { Link, usePathname } from "@/i18n/navigation";

export interface GlobalNavbarProps {
    /** CSS module class that decides at which width this navbar is shown. */
    className: string;
}

// The logo is kept to about three times the height of the wordmark, so that the
// two read as one mark. Any larger and the logo drowns out the name.
const LOGO_WIDTH = 48;
const WORDMARK_WIDTH = 148;

export const MobileNavbar = (props: GlobalNavbarProps) => {
    const t = useTranslations('nav');
    const pathname = usePathname();
    const [mobileMenuActive, setMobileMenuActive] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuActive(!mobileMenuActive);
        document.body.classList.toggle('no-scroll', !mobileMenuActive);
    }

    const closeMenu = () => {
        setMobileMenuActive(false);
        document.body.classList.remove('no-scroll');
    }

    const isSpiritborn = pathname === '/northern-Inuit-dog';

    return (
        <>
            <nav className={`${Styles.navbar} ${props.className}`} aria-label={t('menu')}>
                <Link href={'/'} onClick={closeMenu} aria-label={t('home')} className={Styles.branding}>
                    <Image src={'/images/brand/walkedo-logo.svg'} width={LOGO_WIDTH}
                           height={LOGO_WIDTH * 1677 / 1592} alt={t('logoAlt')}/>
                    {!isSpiritborn ?
                        <Image src={'/images/brand/walkedo-text.svg'}
                               className={Styles.brandingText}
                               width={WORDMARK_WIDTH}
                               height={WORDMARK_WIDTH * 272 / 2572}
                               alt={t('logoAlt')}/> :
                        <Image src={'/images/brand/spiritborn-text.svg'}
                               className={Styles.brandingText}
                               width={WORDMARK_WIDTH}
                               height={WORDMARK_WIDTH * 245 / 2695}
                               alt={t('spiritbornLogoAlt')}/>}
                </Link>

                <div className={Styles.actions}>
                    {/* Phones get the button in the bar at the bottom instead: see SignupBar. */}
                    <WalkedoButtonLink href={signupHref(pathname)} onClick={closeMenu}
                                       className={Styles.navbarSignupBtn} label={t('signup')}/>
                    <button type={'button'}
                            onClick={toggleMobileMenu}
                            className={Styles.menuButton}
                            aria-expanded={mobileMenuActive}
                            aria-label={mobileMenuActive ? t('closeMenu') : t('openMenu')}>
                        <span className={Styles.menuButtonLabel}>{mobileMenuActive ? t('close') : t('menu')}</span>
                        <span className={`${Styles.menuIcon} ${mobileMenuActive ? Styles.menuIconOpen : ''}`}></span>
                    </button>
                </div>
            </nav>

            <div className={`${Styles.menu} ${props.className} ${mobileMenuActive ? Styles.menuOpen : ''}`}>
                <ul className={Styles.menuList}>
                    {NavbarItems.map(item => (
                        <li key={item.key}
                            className={pathname === item.uri ? Styles.menuItemActive : undefined}>
                            <Link href={item.uri}
                                  onClick={closeMenu}
                                  aria-current={pathname === item.uri ? 'page' : undefined}>
                                <span>{t(item.key)}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                {/*
                  * On phones this button lies exactly over the one in SignupBar,
                  * so opening the menu leaves it where it was. Wider screens have
                  * it in the bar above.
                  */}
                <p className={Styles.menuIntro}>{t('signupIntro')}</p>
                <div className={Styles.menuSignupBar}>
                    <WalkedoButtonLink href={signupHref(pathname)} onClick={closeMenu}
                                       fullWidth={true} label={t('signup')}/>
                </div>
            </div>
        </>
    )
}

export default MobileNavbar
