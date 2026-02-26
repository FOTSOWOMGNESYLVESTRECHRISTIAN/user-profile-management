"use client"

import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Twitter, Instagram, Linkedin, Globe, ChevronUp } from 'lucide-react'
import { useRouter, usePathname, useParams } from 'next/navigation'

const TikTokIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
)

const SocialLink = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
    <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white transition-colors rounded-lg hover:bg-gray-700"
        aria-label={label}
    >
        {children}
    </Link>
)

const FooterLink = ({ href, children, external = false }: { href: string; children: React.ReactNode; external?: boolean }) => (
    <Link
        href={href}
        className="text-gray-300 hover:text-white transition-colors block py-1 text-sm"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
        {children}
    </Link>
)

export function Footer() {
    const currentYear = new Date().getFullYear()
    const router      = useRouter()
    const pathname    = usePathname()
    const params      = useParams()
    const currentLocale = (params?.locale as string) || 'fr'

    const changeLanguage = (newLocale: string) => {
        const clean = pathname.replace(`/${currentLocale}`, '')
        router.push(`/${newLocale}${clean}`)
    }

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

    // ── Liens génériques (adaptables à n'importe quelle app) ──────────────────
    const productLinks = [
        { label: 'Fonctionnalités', href: '/features'  },
        { label: 'Tarifs',          href: '/pricing'   },
        { label: 'Sécurité',        href: '/security'  },
        { label: 'Nouveautés',      href: '/changelog' },
    ]

    const companyLinks = [
        { label: 'À propos',      href: '/about',                          external: false },
        { label: 'Blog',          href: '/blog',                           external: false },
        { label: "Centre d'aide", href: 'https://faroty.com/helpdesk.php', external: true  },
        { label: 'Contact',       href: '/contact',                        external: false },
    ]

    const legalLinks = [
        { label: 'CGU',              href: 'https://faroty.com/terms.php'   },
        { label: 'Confidentialité',  href: 'https://faroty.com/privacy.php' },
        { label: 'Mentions légales', href: 'https://faroty.com/company.php' },
    ]

    return (
        <footer className="bg-[#2d2d2d] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">

                {/* ── Grille principale ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

                    {/* Colonne 1 – Logo & description */}
                    <div>
                        <div className="mb-5">
                            <Image
                                src="/logo_empty.png"
                                alt="Logo"
                                width={80}
                                height={80}
                                className="object-contain"
                                priority
                            />
                        </div>
                        <p className="text-gray-300 text-sm mb-5 leading-relaxed font-light">
                            Une plateforme simple et sécurisée pour gérer vos profils
                            et vos opérations en toute confiance.
                        </p>
                        <div className="flex space-x-2">
                            <SocialLink href="https://www.facebook.com/farotyMe/" label="Facebook">
                                <Facebook className="w-5 h-5" />
                            </SocialLink>
                            <SocialLink href="https://www.twitter.com/farotyMe/" label="Twitter">
                                <Twitter className="w-5 h-5" />
                            </SocialLink>
                            <SocialLink href="https://www.tiktok.com/@farotyme" label="TikTok">
                                <TikTokIcon className="w-5 h-5" />
                            </SocialLink>
                            <SocialLink href="https://www.instagram.com/farotyme" label="Instagram">
                                <Instagram className="w-5 h-5" />
                            </SocialLink>
                            <SocialLink href="https://www.linkedin.com/company/faroty" label="LinkedIn">
                                <Linkedin className="w-5 h-5" />
                            </SocialLink>
                        </div>
                    </div>

                    {/* Colonne 2 – Produit */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
                            Produit
                        </h4>
                        <ul className="space-y-1">
                            {productLinks.map(({ label, href }) => (
                                <li key={href}><FooterLink href={href}>{label}</FooterLink></li>
                            ))}
                        </ul>
                    </div>

                    {/* Colonne 3 – Entreprise */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
                            Entreprise
                        </h4>
                        <ul className="space-y-1">
                            {companyLinks.map(({ label, href, external }) => (
                                <li key={href}>
                                    <FooterLink href={href} external={external}>{label}</FooterLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Colonne 4 – Contact */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
                            Contact
                        </h4>
                        <p className="text-gray-300 text-sm leading-relaxed font-light">
                            Douala, Cameroun
                        </p>
                    </div>
                </div>

                {/* ── Séparateur ── */}
                <div className="border-t border-gray-700 my-8" />

                {/* ── Barre du bas ── */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-gray-400 font-light text-sm">
                        © {currentYear} Faroty. Tous droits réservés.
                    </p>

                    {/* Sélecteur de langue */}
                    <button
                        onClick={() => changeLanguage(currentLocale === 'fr' ? 'en' : 'fr')}
                        className="flex items-center gap-2 px-4 py-2 border border-gray-600 rounded-lg hover:border-gray-500 transition-colors"
                        aria-label="Changer la langue"
                    >
                        <Globe className="w-5 h-5" />
                        <span className="text-sm font-light">
              {currentLocale === 'fr' ? 'Français' : 'English'}
            </span>
                    </button>

                    {/* Liens légaux */}
                    <div className="flex items-center gap-5">
                        {legalLinks.map(({ label, href }) => (
                            <Link
                                key={href}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-white transition-colors font-light text-sm"
                            >
                                {label}
                            </Link>
                        ))}

                    </div>

                    {/* Scroll to top */}
                    <button
                        onClick={scrollToTop}
                        className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:opacity-90 shadow-md"
                        style={{ background: '#8352A5' }}
                        aria-label="Retour en haut"
                    >
                        <ChevronUp className="w-5 h-5" />
                    </button>
                </div>

            </div>
        </footer>
    )
}