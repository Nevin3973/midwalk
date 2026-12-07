import { useState, useEffect } from 'react';

export function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function navigate(to) {
  const [rawPath, hash] = to.split('#');
  const currentPath = normalizePath(window.location.pathname);
  const nextPath = rawPath ? normalizePath(rawPath) : currentPath;
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (nextPath !== currentPath) {
    window.history.pushState({}, '', hash ? `${nextPath}#${hash}` : nextPath);
    window.dispatchEvent(new PopStateEvent('popstate'));
  } else if (hash && window.location.hash !== `#${hash}`) {
    window.history.replaceState({}, '', `${nextPath}#${hash}`);
  }

  if (hash) {
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: scrollBehavior });
        }
      }, 40);
    });
  } else {
    window.scrollTo({ top: 0, behavior: scrollBehavior });
  }
}

export function useRoute() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return pathname;
}

export function useSEO({ title, description, path }) {
  useEffect(() => {
    if (title) document.title = title;

    const setMeta = (selector, attr, value) => {
      if (!value) return;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [k, v] = attr;
        el.setAttribute(k, v);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', ['name', 'description'], description);
    setMeta('meta[property="og:title"]', ['property', 'og:title'], title);
    setMeta('meta[property="og:description"]', ['property', 'og:description'], description);
    setMeta('meta[property="twitter:title"]', ['property', 'twitter:title'], title);
    setMeta('meta[property="twitter:description"]', ['property', 'twitter:description'], description);

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${path === '/' ? '/' : path}`;
    setMeta('meta[property="og:url"]', ['property', 'og:url'], canonicalUrl);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path]);
}

