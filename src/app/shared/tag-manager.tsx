import Script from "next/script";

/**
 * Google Tag Manager, which loads Google Analytics here: about 300 KB of script,
 * more than all of the site's own. `lazyOnload` keeps it waiting until the page
 * has loaded and the browser is idle, so that it does not compete with the photos
 * and the video.
 *
 * <GoogleTagManager> from @next/third-parties does the same two things, but has
 * no way to choose when. The first script stays early: it creates the queue, so
 * anything pushed to `dataLayer` before Tag Manager arrives is not lost.
 */
export function TagManager({ id }: { id: string }) {
    return (
        <>
            <Script id="gtm-init">
                {"window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});"}
            </Script>
            <Script id="gtm" strategy="lazyOnload" src={`https://www.googletagmanager.com/gtm.js?id=${id}`}/>
        </>
    );
}
