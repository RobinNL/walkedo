"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import Styles from "./global-footer.module.scss";

/** The pages about the Northern Inuit. Everywhere else the footer shows clients' dogs. */
const KODA_PAGES = ['/casting', '/northern-Inuit-dog'];

/** The photo behind the contact details, with the shade that keeps those readable. */
export const ContactPhoto = () => {
    const t = useTranslations('footer');
    const koda = KODA_PAGES.includes(usePathname());

    return (
        <div className={koda ? Styles.contactKoda : undefined}>
            <div className={Styles.contactPhoto}>
                <Image src={koda
                    ? '/images/portretten/hond-zonsopkomst-heide.webp'
                    : '/images/uitlaatservice/doodles-bos-arnhem.webp'} fill={true}
                       sizes={'(min-width: 901px) 100vw, 1012px'}
                       alt={t(koda ? 'contactImageAltKoda' : 'contactImageAlt')}/>
            </div>
            <div className={Styles.contactShade} aria-hidden={true}></div>
        </div>
    );
};
