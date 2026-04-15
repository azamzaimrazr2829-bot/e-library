import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { home } from '@/routes';

const BOOKS = [
    { h: 52, color: '#3b82f6' },
    { h: 68, color: '#1c1917' },
    { h: 44, color: '#0d9488' },
    { h: 60, color: '#f43f5e' },
    { h: 48, color: '#6366f1' },
    { h: 64, color: '#2563eb' },
    { h: 50, color: '#44403c' },
    { h: 72, color: '#0f766e' },
    { h: 46, color: '#fb7185' },
    { h: 58, color: '#4f46e5' },
    { h: 42, color: '#60a5fa' },
    { h: 66, color: '#292524' },
];

export default function AuthCardLayout({
    children,
    title,
    description,
}: PropsWithChildren<{
    name?: string;
    title?: string;
    description?: string;
}>) {
    return (
        <div
            className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10"
            style={{ position: 'relative', overflow: 'hidden', background: '#04080f' }}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap');

                /* ── Aurora background blobs ── */
                @keyframes aurora1 {
                    0%   { transform: translate(0,0) scale(1); }
                    33%  { transform: translate(60px,-40px) scale(1.15); }
                    66%  { transform: translate(-40px,60px) scale(0.92); }
                    100% { transform: translate(0,0) scale(1); }
                }
                @keyframes aurora2 {
                    0%   { transform: translate(0,0) scale(1); }
                    33%  { transform: translate(-70px,50px) scale(1.1); }
                    66%  { transform: translate(50px,-30px) scale(0.95); }
                    100% { transform: translate(0,0) scale(1); }
                }
                @keyframes aurora3 {
                    0%   { transform: translate(0,0) scale(1) rotate(0deg); }
                    50%  { transform: translate(30px,40px) scale(1.2) rotate(20deg); }
                    100% { transform: translate(0,0) scale(1) rotate(0deg); }
                }
                @keyframes gridFade {
                    0%,100% { opacity: 0.025; }
                    50%     { opacity: 0.045; }
                }

                /* ── Logo book animation ── */
                @keyframes bookFloat {
                    0%,100% { transform: translateY(0px) rotate(-2deg); }
                    50%     { transform: translateY(-7px) rotate(2deg); }
                }
                @keyframes bookGlow {
                    0%,100% { box-shadow: 0 0 24px rgba(59,130,246,0.4), 0 0 48px rgba(59,130,246,0.15); }
                    50%     { box-shadow: 0 0 36px rgba(59,130,246,0.7), 0 0 72px rgba(59,130,246,0.3); }
                }
                @keyframes pageFlip {
                    0%,100% { d: path("M12 5v14"); opacity: 0.9; }
                    50%     { d: path("M12 5c2 3 2 8 0 14"); opacity: 0.6; }
                }
                @keyframes titleShimmer {
                    0%   { background-position: -200% center; }
                    100% { background-position: 200% center; }
                }
                @keyframes subtitleFade {
                    0%,100% { opacity: 0.5; }
                    50%     { opacity: 0.8; }
                }

                /* ── Book shelf ── */
                @keyframes bookWave {
                    0%,100% { transform: translateY(0); }
                    50%     { transform: translateY(-5px); }
                }

                /* ── Card entrance ── */
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(32px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes logoIn {
                    from { opacity: 0; transform: translateY(-16px) scale(0.9); }
                    to   { opacity: 1; transform: translateY(0) scale(1); }
                }

                /* ── Floating dots ── */
                @keyframes floatDot {
                    from { transform: translateY(0) scale(1); opacity: 0.3; }
                    to   { transform: translateY(-22px) scale(1.5); opacity: 0.8; }
                }

                .auth-card-root * { font-family: 'Inter', sans-serif; }
                .auth-card-wrap   { animation: slideUp 0.6s cubic-bezier(.22,1,.36,1) both 0.1s; }
                .logo-wrap        { animation: logoIn 0.6s cubic-bezier(.22,1,.36,1) both; }
                .logo-icon        { animation: bookFloat 4s ease-in-out infinite, bookGlow 4s ease-in-out infinite; }
                .book-spine:hover { filter: brightness(1.4); transform: translateY(-8px) !important; }

                .elibrary-title {
                    font-family: 'Playfair Display', serif !important;
                    font-size: 28px;
                    font-weight: 700;
                    letter-spacing: 0.06em;
                    background: linear-gradient(90deg,
                        #60a5fa 0%,
                        #93c5fd 20%,
                        #ffffff 40%,
                        #93c5fd 60%,
                        #3b82f6 80%,
                        #60a5fa 100%
                    );
                    background-size: 200% auto;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    animation: titleShimmer 4s linear infinite;
                    text-shadow: none;
                    display: block;
                    margin-top: 10px;
                }
                .elibrary-tagline {
                    font-size: 11px;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    color: rgba(96,165,250,0.5);
                    animation: subtitleFade 3s ease-in-out infinite;
                    margin-top: 2px;
                }
            `}</style>

            {/* ── Aurora background ── */}

            {/* Blob 1 — biru besar kiri atas */}
            <div style={{
                position: 'absolute', top: '-180px', left: '-120px',
                width: 600, height: 600, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(37,99,235,0.22) 0%, rgba(59,130,246,0.08) 50%, transparent 70%)',
                animation: 'aurora1 12s ease-in-out infinite',
                pointerEvents: 'none', zIndex: 0,
            }} />

            {/* Blob 2 — indigo kanan bawah */}
            <div style={{
                position: 'absolute', bottom: '-160px', right: '-100px',
                width: 550, height: 550, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(79,70,229,0.2) 0%, rgba(99,102,241,0.07) 50%, transparent 70%)',
                animation: 'aurora2 15s ease-in-out infinite',
                pointerEvents: 'none', zIndex: 0,
            }} />

            {/* Blob 3 — biru muda tengah */}
            <div style={{
                position: 'absolute', top: '30%', left: '30%',
                width: 400, height: 400, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 65%)',
                animation: 'aurora3 18s ease-in-out infinite',
                pointerEvents: 'none', zIndex: 0,
            }} />

            {/* Blob 4 — teal aksen kiri bawah */}
            <div style={{
                position: 'absolute', bottom: '10%', left: '-80px',
                width: 320, height: 320, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(13,148,136,0.12) 0%, transparent 70%)',
                animation: 'aurora1 20s ease-in-out infinite reverse',
                pointerEvents: 'none', zIndex: 0,
            }} />

            {/* Subtle grid overlay */}
            <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: `
                    linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px',
                animation: 'gridFade 8s ease-in-out infinite',
                pointerEvents: 'none', zIndex: 0,
            }} />

            {/* Floating dots */}
            {[...Array(10)].map((_, i) => (
                <div key={i} style={{
                    position: 'absolute',
                    width: i % 3 === 0 ? 3 : 2,
                    height: i % 3 === 0 ? 3 : 2,
                    borderRadius: '50%',
                    background: i % 2 === 0
                        ? 'rgba(96,165,250,0.6)'
                        : 'rgba(99,102,241,0.5)',
                    top: `${8 + i * 9}%`,
                    left: `${4 + i * 10}%`,
                    animation: `floatDot ${3.5 + i * 0.4}s ease-in-out infinite alternate`,
                    animationDelay: `${i * 0.35}s`,
                    pointerEvents: 'none', zIndex: 0,
                }} />
            ))}

            {/* ── Content ── */}
            <div className="auth-card-root flex w-full max-w-md flex-col gap-4" style={{ position: 'relative', zIndex: 1 }}>

                {/* Logo + brand */}
                <Link
                    href={home()}
                    className="logo-wrap flex flex-col items-center gap-0 self-center"
                    style={{ textDecoration: 'none' }}
                >
                    {/* Animated book icon */}
                    <div
                        className="logo-icon"
                        style={{
                            width: 64, height: 64,
                            borderRadius: 18,
                            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            position: 'relative',
                        }}
                    >
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                            {/* Left page */}
                            <path
                                d="M4 4.5h7a3.5 3.5 0 0 1 3.5 3.5v11a2.5 2.5 0 0 0-2.5-2.5H4V4.5z"
                                fill="white"
                                fillOpacity="0.95"
                            />
                            {/* Right page */}
                            <path
                                d="M20 4.5h-7a3.5 3.5 0 0 0-3.5 3.5v11a2.5 2.5 0 0 1 2.5-2.5H20V4.5z"
                                fill="white"
                                fillOpacity="0.45"
                            />
                            {/* Spine line */}
                            <line x1="12" y1="5" x2="12" y2="16.5" stroke="white" strokeWidth="0.75" strokeOpacity="0.4" />
                            {/* Lines on left page */}
                            <line x1="6" y1="9"  x2="10" y2="9"  stroke="white" strokeWidth="0.8" strokeOpacity="0.35" strokeLinecap="round"/>
                            <line x1="6" y1="11" x2="10" y2="11" stroke="white" strokeWidth="0.8" strokeOpacity="0.35" strokeLinecap="round"/>
                            <line x1="6" y1="13" x2="9"  y2="13" stroke="white" strokeWidth="0.8" strokeOpacity="0.35" strokeLinecap="round"/>
                        </svg>

                        {/* Sparkle dots on corner */}
                        <div style={{
                            position: 'absolute', top: -3, right: -3,
                            width: 10, height: 10, borderRadius: '50%',
                            background: 'rgba(147,197,253,0.9)',
                            boxShadow: '0 0 6px rgba(147,197,253,0.8)',
                            animation: 'bookGlow 2s ease-in-out infinite',
                        }} />
                    </div>

                    {/* Brand name */}
                    <span className="elibrary-title">e-Library</span>
                    <span className="elibrary-tagline">Digital Reading Platform</span>
                </Link>

                {/* Card */}
                <div className="auth-card-wrap flex flex-col gap-6">
                    <Card style={{
                        borderRadius: 20,
                        border: '1px solid rgba(59,130,246,0.18)',
                        background: 'rgba(10,18,35,0.82)',
                        backdropFilter: 'blur(28px)',
                        WebkitBackdropFilter: 'blur(28px)',
                        boxShadow: '0 32px 64px rgba(0,0,0,0.65), 0 0 0 1px rgba(59,130,246,0.08), inset 0 1px 0 rgba(255,255,255,0.04)',
                    }}>
                        <CardHeader className="px-8 pt-8 pb-0 text-center">
                            {/* Mini bookshelf */}
                            <div style={{
                                display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                                gap: 3, marginBottom: 20,
                            }}>
                                {BOOKS.map((b, i) => (
                                    <div
                                        key={i}
                                        className="book-spine"
                                        style={{
                                            width: 10,
                                            height: b.h * 0.55,
                                            borderRadius: '2px 2px 0 0',
                                            background: b.color,
                                            opacity: 0.8,
                                            animation: `bookWave ${2.5 + i * 0.2}s ease-in-out infinite`,
                                            animationDelay: `${i * 0.15}s`,
                                            cursor: 'default',
                                            transition: 'all 0.25s ease',
                                        }}
                                    />
                                ))}
                            </div>

                            <CardTitle
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                    fontSize: 22,
                                    fontWeight: 700,
                                    color: '#f1f5f9',
                                    letterSpacing: '-0.01em',
                                }}
                            >
                                {title}
                            </CardTitle>
                            <CardDescription style={{
                                color: 'rgba(148,163,184,0.65)',
                                marginTop: 6,
                                fontSize: 13,
                                letterSpacing: '0.01em',
                            }}>
                                {description}
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="px-8 py-8">
                            {children}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}