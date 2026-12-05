import { useEffect } from 'react';

/**
 * Locks page scrolling while an overlay/modal is open.
 * Sets overflow on both html and body (locking body alone is unreliable because
 * the page scrolls on documentElement), and preserves/restores scroll position.
 */
export function useScrollLock(locked: boolean) {
    useEffect(() => {
        if (!locked) return;

        const html = document.documentElement;
        const body = document.body;
        const scrollY = window.scrollY;

        const prevHtml = html.style.overflow;
        const prevBody = body.style.overflow;
        const prevPosition = body.style.position;
        const prevTop = body.style.top;
        const prevWidth = body.style.width;

        html.style.overflow = 'hidden';
        body.style.overflow = 'hidden';
        body.style.position = 'fixed';
        body.style.top = `-${scrollY}px`;
        body.style.width = '100%';

        return () => {
            html.style.overflow = prevHtml;
            body.style.overflow = prevBody;
            body.style.position = prevPosition;
            body.style.top = prevTop;
            body.style.width = prevWidth;
            window.scrollTo(0, scrollY);
        };
    }, [locked]);
}
