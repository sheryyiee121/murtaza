import React from 'react';
import Link from 'next/link';
import Pricing from '../components/Pricing';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Firestick IPTV Subscription Prices UK',
    description: 'Compare Firestick IPTV subscription prices and package durations in the UK. Check device compatibility, content rights, renewal, and cancellation terms before subscribing.',
    keywords: [
        'IPTV plans UK',
        'IPTV pricing UK',
        'Firestick IPTV subscription UK',
        'Firestick subscription IPTV',
        'Firestick subscription price UK',
        'Firestick packages UK',
        'Firestick TV packages',
        'Fire TV Stick plans'
    ],
    alternates: {
        canonical: '/pricing'
    },
    openGraph: {
        title: 'Firestick IPTV Subscription Prices UK',
        description: 'Compare Firestick IPTV subscription prices and package durations in the UK. Check device compatibility, content rights, renewal, and cancellation terms before subscribing.',
        url: 'https://www.quicktvpackagess.co.uk/pricing',
        locale: 'en_GB',
        type: 'website'
    }
};

export default function PricingPage() {
    return (
        <main id="main-content" style={{ background: "#000", minHeight: "100vh" }}>
            <h1 style={{ color: "#fff", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, margin: "0 auto", maxWidth: "1200px", padding: "120px 24px 0", textAlign: "center" }}>
                Firestick IPTV Subscription Plans and Prices in the UK
            </h1>
            <Pricing />
            <style>{`
                .pricing-guide {
                    max-width: 900px;
                    margin: 0 auto;
                    padding: 0 24px 96px;
                    color: #bbb;
                    line-height: 1.75;
                }

                .pricing-guide h2,
                .pricing-guide h3 {
                    color: #fff;
                    line-height: 1.3;
                }

                .pricing-guide h2 {
                    font-size: clamp(26px, 4vw, 36px);
                    margin: 0 0 16px;
                }

                .pricing-guide h3 {
                    font-size: 20px;
                    margin: 32px 0 10px;
                }

                .pricing-guide a {
                    color: #60a5fa;
                    text-underline-offset: 3px;
                }

                .pricing-guide ul {
                    padding-left: 24px;
                }

                .pricing-guide li {
                    margin: 8px 0;
                }
            `}</style>
            <section className="pricing-guide" aria-labelledby="pricing-guide-title">
                <h2 id="pricing-guide-title">Compare Firestick packages before you subscribe</h2>
                <p>
                    The plans above are service subscriptions; a Fire TV Stick is a separate device.
                    Before choosing a Firestick IPTV subscription, compare the full price for the term,
                    renewal and cancellation conditions, supported apps, device limits, and the provider&apos;s
                    rights to the content it offers.
                </p>

                <h3>How much do Firestick IPTV packages cost?</h3>
                <p>
                    The current advertised prices and durations are shown in the plan cards above. Check
                    the total payment and renewal terms with the provider before ordering, as prices and
                    offers can change. These Firestick plan prices are not prices for Sky Glass or a Sky
                    subscription.
                </p>

                <h3>Does a Sky Glass IPTV subscription work on Firestick?</h3>
                <p>
                    Sky Glass and Amazon Fire TV Stick are separate products, and a search phrase such as
                    “Sky Glass IPTV” does not establish that an app or subscription is official or supported
                    on both. Confirm app availability with the service publisher and check the terms for your
                    exact device. Read our <Link href="/blog/5">Sky Glass and Firestick compatibility guide</Link>
                    {' '}for a fuller explanation.
                </p>

                <h3>What should I check on a Firestick package?</h3>
                <ul>
                    <li>Whether the price is recurring, the renewal amount, and how to cancel.</li>
                    <li>Whether your exact Fire TV Stick model and preferred app are supported.</li>
                    <li>How many devices or simultaneous streams the plan allows.</li>
                    <li>Who operates the service and whether it is authorised to provide its content.</li>
                </ul>
                <p>
                    For device setup and app-safety checks, see the <Link href="/setup">Fire TV Stick setup guide</Link>.
                </p>
            </section>
        </main>
    );
}
