import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ogImage, pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";
import { JsonLd } from "@/app/shared/json-ld";
import { service } from "@/app/shared/structured-data";
import { monthlyPrice, TIERS } from "../../../../lib/pricing";

export async function generateMetadata(
    { params }: { params: Promise<{ locale: string }> },
): Promise<Metadata> {
    return pageMetadata({
        locale: (await params).locale as Locale,
        key: 'uitlaatservice',
        path: '/uitlaatservice',
        image: ogImage('uitlaatservice-2027'),
    });
}

export default async function Layout(
    { children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> },
) {
    const locale = (await params).locale as Locale;
    const t = await getTranslations({ locale, namespace: 'metadata' });

    // The subscription tiers priced on the page, cheapest to most expensive.
    const schema = service({
        locale,
        name: t('uitlaatservice.title'),
        description: t('uitlaatservice.description'),
        path: '/uitlaatservice',
        image: '/images/og/uitlaatservice-2027.jpg',
        lowPrice: monthlyPrice('uitlaatservice', TIERS[0]),
        highPrice: monthlyPrice('uitlaatservice', TIERS[TIERS.length - 1]),
        offerCount: TIERS.length,
        unitCode: 'MON',
    });

    return (
        <>
            <JsonLd data={schema} />
            {children}
        </>
    );
}
