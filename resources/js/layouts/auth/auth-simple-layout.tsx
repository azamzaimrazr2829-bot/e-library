import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div
            className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10"
            style={{
                background: 'linear-gradient(160deg, #0a0a0a 0%, #0f172a 60%, #0a0a0a 100%)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Glow */}
            <div style={{
                position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
                width: 500, height: 300,
                borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(59,130,246,0.08) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700&display=swap');
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                .simple-root * { font-family: 'Inter', sans-serif; }
                .simple-wrap { animation: fadeUp 0.5s cubic-bezier(.22,1,.36,1) both; }
            `}</style>

            <div className="simple-root w-full max-w-sm">
                <div className="simple-wrap flex flex-col gap-8">
                    {/* Brand */}
                    <div className="flex flex-col items-center gap-3">
                        <Link href={home()} className="flex flex-col items-center gap-2" style={{ textDecoration: 'none' }}>
                            <div style={{
                                width: 52, height: 52,
                                borderRadius: 14,
                                background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 0 28px rgba(59,130,246,0.3)',
                            }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                                    <path d="M4 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H4V4z" fill="white" fillOpacity="0.9"/>
                                    <path d="M20 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8V4z" fill="white" fillOpacity="0.5"/>
                                </svg>
                            </div>
                            <span style={{
                                fontFamily: "'Playfair Display', serif",
                                fontWeight: 700, fontSize: 20,
                                color: '#3b82f6', letterSpacing: '0.04em',
                            }}>e-Library</span>
                        </Link>

                        <div className="space-y-1 text-center">
                            <h1 style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: 22, fontWeight: 600,
                                color: '#f3f4f6', letterSpacing: '-0.01em',
                            }}>{title}</h1>
                            <p style={{ fontSize: 13, color: 'rgba(156,163,175,0.6)' }}>
                                {description}
                            </p>
                        </div>
                    </div>

                    {/* Content box */}
                    <div style={{
                        borderRadius: 18,
                        border: '1px solid rgba(59,130,246,0.12)',
                        background: 'rgba(15,23,42,0.8)',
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