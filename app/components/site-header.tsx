'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { firm } from '@/lib/content';
import { services } from '@/lib/services';

const pages = [
  { href: '/el-despacho', label: 'El despacho' },
  { href: '/contacto', label: 'Contacto', cta: true },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const headerRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [specialtiesOpen, setSpecialtiesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastPointer = useRef('');
  const specialtiesId = useId();
  const menuId = useId();

  // Home: el menú aparece al dejar atrás la primera sección (eslogan).
  useEffect(() => {
    if (!isHome) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const update = () => {
      const header = headerRef.current?.offsetHeight ?? 0;
      setPastHero(hero.getBoundingClientRect().bottom <= header);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [isHome]);

  useEffect(() => {
    if (!specialtiesOpen && !menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSpecialtiesOpen(false);
        setMenuOpen(false);
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setSpecialtiesOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [specialtiesOpen, menuOpen]);

  // Menú móvil a pantalla completa: bloquea el scroll de la página mientras está abierto
  // y se cierra si la ventana pasa a tamaño de escritorio.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 761px)');
    const onChange = (event: MediaQueryListEvent) => { if (event.matches) setMenuOpen(false); };
    desktop.addEventListener('change', onChange);
    return () => {
      root.style.overflow = previous;
      desktop.removeEventListener('change', onChange);
    };
  }, [menuOpen]);

  const hidden = isHome && !pastHero;
  const isSpecialty = services.some(({ slug }) => pathname === `/${slug}`);

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-mode={isHome ? 'reveal' : 'fixed'}
      data-visible={hidden ? 'false' : 'true'}
      data-menu-open={menuOpen ? 'true' : 'false'}
      inert={hidden}
    >
      <div className="site-header-inner">
        <Link href="/" className="site-header-logo brand-home-link" aria-label={`Inicio de ${firm.name}`}>
          <Image className="brand-symbol" src="/images/pilares-symbol.svg" alt="" width={114} height={114} />
          <span className="brand-name-primary" aria-hidden="true">{firm.primaryName}</span>
          <span className="brand-name-secondary" aria-hidden="true">{firm.secondaryName}</span>
        </Link>
        <button
          type="button"
          className="site-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="site-menu-toggle-icon" aria-hidden="true"><span /><span /><span /></span>
          <span className="visually-hidden">{menuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
        </button>
        <nav
          className="site-nav"
          id={menuId}
          aria-label="Principal"
          onClick={(event) => {
            // Cierra los menús al elegir una página.
            if ((event.target as HTMLElement).closest('a')) {
              setSpecialtiesOpen(false);
              setMenuOpen(false);
            }
          }}
        >
          <ul className="site-nav-list">
            <li
              className="site-nav-dropdown"
              data-open={specialtiesOpen ? 'true' : 'false'}
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') setSpecialtiesOpen(true); }}
              onPointerLeave={(event) => { if (event.pointerType === 'mouse') setSpecialtiesOpen(false); }}
            >
              <button
                type="button"
                className="site-nav-trigger"
                aria-expanded={specialtiesOpen}
                aria-controls={specialtiesId}
                data-current={isSpecialty ? 'true' : undefined}
                onPointerDown={(event) => { lastPointer.current = event.pointerType; }}
                onClick={() => {
                  // Con ratón se abre por hover: el clic no lo cierra. Con teclado o táctil, alterna.
                  if (lastPointer.current === 'mouse') setSpecialtiesOpen(true);
                  else setSpecialtiesOpen((open) => !open);
                  lastPointer.current = '';
                }}
              >
                Especialidades
                <svg className="site-nav-caret" aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="m1.5 3.5 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </button>
              <ul className="site-nav-submenu" id={specialtiesId}>
                {services.map(({ slug, menuLabel }) => (
                  <li key={slug}>
                    <Link href={`/${slug}`} aria-current={pathname === `/${slug}` ? 'page' : undefined}>{menuLabel}</Link>
                  </li>
                ))}
              </ul>
            </li>
            {pages.map(({ href, label, cta }) => (
              <li key={href} className={cta ? 'site-nav-cta-item' : undefined}>
                <Link className={cta ? 'site-nav-cta' : 'site-nav-link'} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
