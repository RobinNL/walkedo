"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Styles from "./leaf-curtain.module.scss";

/** How long the leaves take to catch up with the mouse, in ms. */
const PARALLAX_LAG = 320;

/**
 * Beech leaves in front of a portrait. On load they hang over it and part, after
 * which they frame it, swaying a little. The closer a branch is to the camera, the
 * blurrier it is and the more it moves with the mouse and with scrolling.
 *
 * Every size and distance is a percentage of the width of this element. Give it the
 * box of the photo and the leaves open around the same spot at every screen width.
 *
 * All of it is CSS, so it also runs before (or without) hydration. The script only
 * adds the mouse. Purely decorative, so hidden from screen readers.
 */
export const LeafCurtain = ({ className }: { className?: string }) => {
    const root = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const curtain = root.current;
        const wanted = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;
        if (!curtain || !wanted) return;

        const target = { x: 0, y: 0 };
        const current = { x: 0, y: 0 };
        let frame = 0;
        let last = 0;

        const step = (now: number) => {
            const share = 1 - Math.exp(-(now - last) / PARALLAX_LAG);
            last = now;
            current.x += (target.x - current.x) * share;
            current.y += (target.y - current.y) * share;
            curtain.style.setProperty('--x', current.x.toFixed(3));
            curtain.style.setProperty('--y', current.y.toFixed(3));
            // Stops once the leaves have caught up, until the mouse moves again.
            const left = Math.abs(target.x - current.x) + Math.abs(target.y - current.y);
            frame = left > .002 ? requestAnimationFrame(step) : 0;
        };

        const follow = (event: PointerEvent) => {
            if (window.scrollY > window.innerHeight) return;
            target.x = 1 - 2 * event.clientX / window.innerWidth;
            target.y = 1 - 2 * event.clientY / window.innerHeight;
            if (!frame) {
                last = performance.now();
                frame = requestAnimationFrame(step);
            }
        };

        window.addEventListener('pointermove', follow, { passive: true });
        return () => {
            window.removeEventListener('pointermove', follow);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div ref={root} className={`${Styles.curtain} ${className ?? ''}`} aria-hidden={true}>
            <div className={`${Styles.branch} ${Styles.top}`}>
                <div className={Styles.entrance}>
                    <Image src={'/images/bladeren/beukentak.webp'} alt={''} width={1080} height={670}
                           sizes={'(min-width: 768px) 1120px, 142vw'} loading={'eager'} className={Styles.leaves}/>
                </div>
            </div>
            <div className={`${Styles.branch} ${Styles.left}`}>
                <div className={Styles.entrance}>
                    <Image src={'/images/bladeren/beukentak-links.webp'} alt={''} width={560} height={903}
                           sizes={'(min-width: 768px) 500px, 64vw'} loading={'eager'} className={Styles.leaves}/>
                </div>
            </div>
            <div className={`${Styles.branch} ${Styles.right}`}>
                <div className={Styles.entrance}>
                    <Image src={'/images/bladeren/beukentak-rechts.webp'} alt={''} width={320} height={516}
                           sizes={'320px'} loading={'eager'} className={Styles.leaves}/>
                </div>
            </div>
            <div className={`${Styles.branch} ${Styles.nearLeft}`}>
                <div className={Styles.entrance}>
                    <div className={Styles.leaves}></div>
                </div>
            </div>
            <div className={`${Styles.branch} ${Styles.nearTop}`}>
                <div className={Styles.entrance}>
                    <div className={Styles.leaves}></div>
                </div>
            </div>
        </div>
    );
};
