import { Link, usePage } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

const SHELF_BOOKS = [
    { h: 90, color: '#3b82f6', title: 'Sejarah Nusantara' },
    { h: 120, color: '#292524', title: 'Ilmu Pengetahuan' },
    { h: 80,  color: '#0d9488', title: 'Sastra Indonesia' },
    { h: 110, color: '#f43f5e', title: 'Teknologi Modern' },
    { h: 95,  color: '#6366f1', title: 'Filsafat Timur' },
    { h: 105, color: '#2563eb', title: 'Novel Klasik' },
    { h: 85,  color: '#44403c', title: 'Ekonomi Global' },
    { h: 115, color: '#0f766e', title: 'Biografi Tokoh' },
    { h: 75,  color: '#fb7185', title: 'Puisi & Prosa' },
    { h: 100, color: '#4f46e5', title: 'Sains & Alam' },
    { h: 88,  color: '#60a5fa', title: 'Psikologi' },
    { h: 108, color: '#1c1917', title: 'Hukum & Politik' },
    { h: 82,  color: '#14b8a6', title: 'Matematika' },
    { h: 98,  color: '#e11d48', title: 'Budaya Dunia' },
];

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const { name } = usePage().props as { name?: string };

    return (
        <div
            className="relative grid h-dvh flex-col items-center justify-center lg:grid-cols-2"
            style={{ background: '#0a0a0a' }}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');
                @keyframes fadeRight {
                    from { opacity: 0; transform: translateX(-20px); }
                    to   { opacity: 1; transform: translateX(0); }
                }
                @keyframes fadeLeft {
                    from { opacity: 0; transform: translateX(20px); }
                    to   { opacity: 1; transform: translateX(0); }
                }
                @keyframes bookRise {
                    from { opacity: 0; transform: translateY(30px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes shimmer {
                    0%, 100% { opacity: 0.6; }
                    50%       { opacity: 1; }
                }
                .split-root * { font-family: 'Inter', sans-serif; }
                .split-left  { animation: fadeRight 0.6s cubic-bezier(.22,1,.36,1) both; }
                .split-right { animation: fadeLeft  0.6s cubic-bezier(.22,1,.36,1) 0.1s both; }
                .book-3d:hover {
                    transform: translateY(-12px) scale(1.05) !important;
                    filter: brightness(1.25);
                    transition: all 0.25s cubic-bezier(.22,1,.36,1);
                }
            `}</style>

            {/* LEFT PANEL — decorative library */}
            <div
                className="split-left relative hidden h-full flex-col justify-between overflow-hidden p-10 lg:flex"
                style={{
                    background: 'linear-gradient(160deg, #0f172a 0%, #0a0a0a 100%)',
                    borderRight: '1px solid rgba(59,130,246,0.1)',
                }}
            >
                {/* Ambient top glow */}
                <div style={{
                    position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
                    width: 400, height: 300,
                    borderRadius: '50%',
                    background: 'radial-gradient(ellipse, rgba(59,130,246,0.15) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                {/* Brand top-left */}
                <Link href={home()} style={{ textDecoration: 'none', position: 'relative', zIndex: 2 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                            width: 40, height: 40, borderRadius: 10,
                            background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 0 20px rgba(59,130,246,0.3)',
                        }}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                                <path d="M4 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H4V4z" fill="white" fillOpacity="0.9"/>
                                <path d="M20 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8V4z" fill="white" fillOpacity="0.5"/>
                            </svg>
                        </div>
                        <span style={{
                            fontFamily: "'Playfair Display', serif",
                            fontWeight: 700, fontSize: 20,
                            color: '#3b82f6', letterSpacing: '0.04em',
                        }}>{name || 'e-Library'}</span>
                    </div>
                </Link>

                {/* Center quote */}
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <p style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: 28, fontWeight: 600, lineHeight: 1.4,
                        color: 'rgba(243,244,246,0.9)',
                        marginBottom: 12,
                    }}>
                        "Membaca adalah jendela<br />menuju dunia tanpa batas."
                    </p>
                    <p style={{ fontSize: 13, color: 'rgba(156,163,175,0.5)', letterSpacing: '0.05em' }}>
                        — Koleksi Digital e-Library
                    </p>
                </div>

                {/* Bookshelf at bottom */}
                <div style={{ position: 'relative', zIndex: 2 }}>
                    {/* Shelf plank */}
                    <div style={{
                        height: 6, borderRadius: 3,
                        background: 'linear-gradient(90deg, #1e40af, #3b82f6, #1e40af)',
                        marginBottom: 0,
                        boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
                    }} />
                    <div style={{
                        display: 'flex', alignItems: 'flex-end',
                        gap: 4, paddingBottom: 0,
                    }}>
                        {SHELF_BOOKS.map((b, i) => (
                            <div
                                key={i}
                                className="book-3d"
                                title={b.title}
                                style={{
                                    flex: 1,
                                    height: b.h * 0.72,
                                    borderRadius: '3px 3px 0 0',
                                    background: `linear-gradient(180deg, ${b.color}cc, ${b.color})`,
                                    boxShadow: `inset -3px 0 6px rgba(0,0,0,0.4), 2px 0 4px rgba(0,0,0,0.3)`,
                                    cursor: 'default',
                                    animation: `bookRise 0.6s cubic-bezier(.22,1,.36,1) both`,
                                    animationDelay: `${0.3 + i * 0.04}s`,
                                    transition: 'all 0.25s cubic-bezier(.22,1,.36,1)',
                                    position: 'relative',
                                    overflow: 'hidden',
                                }}
                            >
                                {/* Spine shine */}
                                <div style={{
                                    position: 'absolute', top: 0, left: '20%',
                                    width: '15%', height: '100%',
                                    background: 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, transparent 60%)',
                                    borderRadius: 2,
                                }} />
                            </div>
                        ))}
                    </div>
                    {/* Shadow under shelf */}
                    <div style={{
                        height: 12,
                        background: 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, transparent 100%)',
                        borderRadius: '0 0 4px 4px',
                    }} />
                </div>
            </div>

            {/* RIGHT PANEL — form */}
            <div
                className="split-right flex h-full w-full items-center justify-center px-8 py-12"
                style={{
                    background: 'linear-gradient(160deg, #0f172a 0%, #0a0a0a 100%)',
                }}
            >
                <div className="split-root mx-auto flex w-full max-w-sm flex-col gap-8">
                    {/* Mobile brand (hidden on lg) */}
                    <Link
                        href={home()}
                        className="flex items-center justify-center gap-2 lg:hidden"
                        style={{ textDecoration: 'none' }}
                    >
                        <div style={{
                            width: 38, height: 38, borderRadius: 10,
                            background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M4 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H4V4z" fill="white" fillOpacity="0.9"/>
                                <path d="M20 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8V4z" fill="white" fillOpacity="0.5"/>
                            </svg>
                        </div>
                        <span style={{
                            fontFamily: "'Playfair Display', serif",
                            fontWeight: 700, fontSize: 18, color: '#3b82f6',
                        }}>e-Library</span>
                    </Link>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <h1 style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: 26, fontWeight: 700,
                            color: '#f3f4f6', letterSpacing: '-0.01em',
                            textAlign: 'center',
                        }}>{title}</h1>
                        <p style={{
                            fontSize: 13, color: 'rgba(156,163,175,0.5)',
                            textAlign: 'center',
                        }}>{description}</p>
                    </div>

                    <div style={{
                        borderRadius: 18,
                        border: '1px solid rgba(59,130,246,0.12)',
                        background: 'rgba(15,23,42,0.75)',
                        backdropFilter: 'blur(20px)',
                        padding: '32px 28px',
                        boxShadow: '0 24px 48px rgba(0,0,0,0.5)',
                    }}>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}