'use client';

import React, { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { formatPrice, isRounded, monthlyPrice, TIERS, type PricingService } from "../../lib/pricing";
import Styles from "./pricing.module.scss";

const SERVICES: readonly PricingService[] = ["uitlaatservice", "dagopvang"];

export interface PricingProps {
    /** The service shown until the visitor picks the other one. */
    defaultService: PricingService;
}

/**
 * The subscription prices for both services, with a toggle to switch between
 * them, so a visitor on either page can compare without navigating away.
 *
 * Every block names what the subscription buys (the visits per week) before the
 * amount, and repeats the billing period next to it, so the weekly frequency is
 * never mistaken for the frequency of the payment.
 *
 * The toggle follows the ARIA tabs pattern: one tab stop for the whole strip,
 * arrow keys move between the two options.
 */
export const WalkedoPricing = ({ defaultService }: PricingProps) => {
    const t = useTranslations('pricing');
    const [service, setService] = useState<PricingService>(defaultService);
    const tabs = useRef<Partial<Record<PricingService, HTMLButtonElement | null>>>({});

    const select = (next: PricingService) => {
        setService(next);
        tabs.current[next]?.focus();
    };

    const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
        const current = SERVICES.indexOf(service);

        switch (event.key) {
            case 'ArrowLeft':
            case 'ArrowUp':
                select(SERVICES[(current + SERVICES.length - 1) % SERVICES.length]);
                break;
            case 'ArrowRight':
            case 'ArrowDown':
                select(SERVICES[(current + 1) % SERVICES.length]);
                break;
            case 'Home':
                select(SERVICES[0]);
                break;
            case 'End':
                select(SERVICES[SERVICES.length - 1]);
                break;
            default:
                return;
        }

        event.preventDefault();
    };

    return (
        <div className={Styles.pricing}>
            <div className={Styles.serviceToggle} role="tablist" aria-label={t('toggleLabel')}>
                {SERVICES.map((option) => (
                    <button
                        key={option}
                        ref={(element) => { tabs.current[option] = element; }}
                        type="button"
                        role="tab"
                        id={`pricing-tab-${option}`}
                        aria-selected={service === option}
                        aria-controls={`pricing-panel-${option}`}
                        tabIndex={service === option ? 0 : -1}
                        className={`${Styles.serviceOption} ${service === option ? Styles.serviceOptionSelected : ''}`}
                        onClick={() => setService(option)}
                        onKeyDown={onKeyDown}
                    >
                        {t(`services.${option}`)}
                    </button>
                ))}
            </div>

            <div
                role="tabpanel"
                id={`pricing-panel-${service}`}
                aria-labelledby={`pricing-tab-${service}`}
                tabIndex={0}
            >
                <p className={Styles.subscriptionIntro}>{t(`intro.${service}`)}</p>

                <div className={Styles.subscriptionRow}>
                    {TIERS.map((count) => (
                        <div className={Styles.subscriptionBlock} key={count}>
                            <h3 className={Styles.frequency}>{t(`frequency.${service}`, { count })}</h3>
                            <p className={Styles.amount}>
                                {formatPrice(monthlyPrice(service, count))}
                                <span className={Styles.period}>{t('perMonth')}</span>
                            </p>
                        </div>
                    ))}
                </div>

                {TIERS.some((count) => isRounded(service, count)) && (
                    <p className={Styles.roundedNote}>{t('roundedNote')}</p>
                )}
            </div>
        </div>
    );
};
