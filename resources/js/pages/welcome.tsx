import { Head, Link } from '@inertiajs/react';
import { motion } from 'motion/react';
import { BookOpen, Search, Star, Users, ArrowRight, BookMarked, Sparkles, Zap, Shield } from 'lucide-react';

type Props = {
    auth: {
        user: { name: string } | null;
    };
    stats: {
        total_books: number;
        total_users: number;
        total_categories: number;
        satisfaction: number;
    };
};

const fadeUp = {
    hidden: { opacity: 0, y: 32, filter: 'blur(6px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: 'easeOut' as const } },
};
const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const features = [
    {
        icon: BookOpen,
        title: 'Koleksi Lengkap',
        desc: 'Ribuan judul buku dari berbagai genre tersedia untuk kamu jelajahi kapan saja.',
        gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        glow: 'rgba(99,102,241,0.25)',
    },
    {
        icon: Search,
        title: 'Pencarian Cerdas',
        desc: 'Temukan buku berdasarkan judul, pengarang, genre, atau kata kunci dengan mudah.',
        gradient: 'linear-gradient(135deg, #0ea5e9, #06b6d4)',
        glow: 'rgba(14,165,233,0.25)',
    },
    {
        icon: Star,
        title: 'Wishlist Personal',
        desc: 'Simpan buku favoritmu ke wishlist dan kelola koleksi bacaan pribadimu.',
        gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
        glow: 'rgba(245,158,11,0.25)',
    },
    {
        icon: Users,
        title: 'Komunitas Pembaca',
        desc: 'Bergabung dengan ribuan pembaca, bagikan ulasan, dan temukan rekomendasi.',
        gradient: 'linear-gradient(135deg, #10b981, #0d9488)',
        glow: 'rgba(16,185,129,0.25)',
    },
    {
        icon: Zap,
        title: 'Akses Instan',
        desc: 'Baca preview buku langsung dari browser tanpa perlu download aplikasi tambahan.',
        gradient: 'linear-gradient(135deg, #f43f5e, #e11d48)',
        glow: 'rgba(244,63,94,0.25)',
    },
    {
        icon: Shield,
        title: 'Aman & Terpercaya',
        desc: 'Data kamu terlindungi dengan sistem keamanan berlapis dan enkripsi modern.',
        gradient: 'linear-gradient(135deg, #8b5cf6, #d946ef)',
        glow: 'rgba(139,92,246,0.25)',
    },
];

function formatNumber(n: number): string {
    if (n >= 1000) return (n / 1000).toFixed(1).replace('.0', '') + 'K+';
    return n.toString() + '+';
}

export default function Welcome({ auth, stats }: Props) {
    const statItems = [
        { value: formatNumber(stats.total_books),  label: 'Koleksi Buku',      color: '#818cf8' },
        { value: formatNumber(stats.total_users),  label: 'Anggota Aktif',     color: '#38bdf8' },
        { value: stats.total_categories + '+',     label: 'Kategori',          color: '#34d399' },
        { value: stats.satisfaction + '%',         label: 'Kepuasan Pengguna', color: '#fbbf24' },
    ];

    return (
        <>
            <Head title="e-Library — Perpustakaan Digital" />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
                *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
                body { background: #05070f; }

                .btn-primary {
                    display: inline-flex; align-items: center; gap: 8px;
                    padding: 13px 28px; border-radius: 14px;
                    background: linear-gradient(135deg, #6366f1, #8b5cf6);
                    color: #fff; font-size: 14px; font-weight: 700;
                    text-decoration: none; transition: all 0.2s;
                    box-shadow: 0 8px 24px rgba(99,102,241,0.4);
                    font-family: 'Plus Jakarta Sans', sans-serif;
                }
                .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(99,102,241,0.55); }

                .btn-secondary {
                    display: inline-flex; align-items: center; gap: 8px;
                    padding: 13px 28px; border-radius: 14px;
                    background: rgba(255,255,255,0.06);
                    border: 1px solid rgba(255,255,255,0.12);
                    color: rgba(200,210,230,0.9); font-size: 14px; font-weight: 600;
                    text-decoration: none; transition: all 0.2s;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                }
                .btn-secondary:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.22); }

                .feature-card {
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.07);
                    border-radius: 20px; padding: 28px;
                    transition: all 0.25s ease;
                }
                .feature-card:hover {
                    background: rgba(255,255,255,0.06);
                    border-color: rgba(255,255,255,0.14);
                    transform: translateY(-4px);
                }

                .nav-link {
                    padding: 8px 16px; border-radius: 10px;
                    color: rgba(160,175,200,0.85); font-size: 13px; font-weight: 500;
                    text-decoration: none; transition: all 0.15s;
                }
                .nav-link:hover { color: #fff; background: rgba(255,255,255,0.07); }

                .stat-pill {
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 16px; padding: 24px;
                    text-align: center; transition: all 0.2s;
                }
                .stat-pill:hover { background: rgba(255,255,255,0.07); transform: translateY(-2px); }

                @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
                @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
            `}</style>

            <div style={{ minHeight: '100vh', background: '#05070f', color: '#e2e8f0', fontFamily: "'Plus Jakarta Sans', sans-serif", overflow: 'hidden' }}>

                {/* Ambient blobs */}
                <div style={{ position: 'fixed', top: '-10%', left: '-5%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', pointerEvents: 'none', animation: 'float 8s ease-in-out infinite' }} />
                <div style={{ position: 'fixed', top: '30%', right: '-8%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)', pointerEvents: 'none', animation: 'float2 10s ease-in-out infinite' }} />
                <div style={{ position: 'fixed', bottom: '0%', left: '30%', width: 700, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

                {/* ── Navbar ── */}
                <motion.nav
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        position: 'sticky', top: 0, zIndex: 50,
                        borderBottom: '1px solid rgba(255,255,255,0.06)',
                        background: 'rgba(5,7,15,0.8)',
                        backdropFilter: 'blur(20px)',
                        padding: '0 6%',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        height: 68,
                    } as React.CSSProperties}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                            width: 38, height: 38, borderRadius: 12,
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 4px 14px rgba(99,102,241,0.4)',
                        }}>
                            <BookOpen size={18} color="#fff" />
                        </div>
                        <span style={{ fontSize: 18, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.02em' }}>
                            eLibrary
                        </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {auth.user ? (
                            <Link href="/dashboard" className="btn-primary" style={{ padding: '8px 18px', fontSize: 13 }}>
                                Dashboard <ArrowRight size={14} />
                            </Link>
                        ) : (
                            <>
                                <Link href="/login" className="nav-link">Masuk</Link>
                                <Link href="/register" style={{
                                    padding: '8px 18px', borderRadius: 10,
                                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                    color: '#fff', fontSize: 13, fontWeight: 700,
                                    textDecoration: 'none',
                                    boxShadow: '0 4px 14px rgba(99,102,241,0.35)',
                                }}>
                                    Daftar Gratis
                                </Link>
                            </>
                        )}
                    </div>
                </motion.nav>

                {/* ── Hero ── */}
                <section style={{ padding: '100px 6% 80px', textAlign: 'center', maxWidth: 900, margin: '0 auto', position: 'relative' }}>
                    <motion.div variants={stagger} initial="hidden" animate="visible">

                        <motion.div variants={fadeUp}>
                            <span style={{
                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                padding: '6px 16px', borderRadius: 50,
                                background: 'rgba(99,102,241,0.15)',
                                border: '1px solid rgba(99,102,241,0.3)',
                                color: '#a5b4fc', fontSize: 12, fontWeight: 700,
                                marginBottom: 28, letterSpacing: '0.05em', textTransform: 'uppercase' as const,
                            }}>
                                <Sparkles size={12} /> Perpustakaan Digital Modern
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} style={{
                            fontSize: 'clamp(40px, 6.5vw, 72px)',
                            fontWeight: 800, lineHeight: 1.08,
                            color: '#f1f5f9', marginBottom: 24,
                            letterSpacing: '-0.03em',
                        } as React.CSSProperties}>
                            Temukan Dunia Baru<br />
                            <span style={{
                                background: 'linear-gradient(135deg, #818cf8, #c084fc, #f472b6)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            } as React.CSSProperties}>
                                Lewat Setiap Buku
                            </span>
                        </motion.h1>

                        <motion.p variants={fadeUp} style={{
                            fontSize: 17, color: 'rgba(148,163,184,0.75)',
                            lineHeight: 1.75, maxWidth: 540, margin: '0 auto 40px',
                        } as React.CSSProperties}>
                            Platform perpustakaan digital yang memudahkan kamu menemukan,
                            menyimpan, dan menikmati ribuan koleksi buku dari genggaman tangan.
                        </motion.p>

                        <motion.div variants={fadeUp} style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' } as React.CSSProperties}>
                            <Link href={auth.user ? '/dashboard' : '/register'} className="btn-primary">
                                {auth.user ? 'Ke Dashboard' : 'Mulai Gratis'} <ArrowRight size={16} />
                            </Link>
                            <Link href="/koleksi" className="btn-secondary">
                                <BookMarked size={16} /> Jelajahi Koleksi
                            </Link>
                        </motion.div>
                    </motion.div>
                </section>

                {/* ── Stats ── */}
                <section style={{ padding: '0 6% 80px' }}>
                    <motion.div
                        variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
                        style={{
                            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                            gap: 14, maxWidth: 780, margin: '0 auto',
                        } as React.CSSProperties}
                    >
                        {statItems.map(stat => (
                            <motion.div key={stat.label} variants={fadeUp} className="stat-pill">
                                <div style={{
                                    fontSize: 32, fontWeight: 800,
                                    color: stat.color,
                                    lineHeight: 1, marginBottom: 6,
                                    letterSpacing: '-0.02em',
                                }}>{stat.value}</div>
                                <div style={{ fontSize: 12, color: 'rgba(148,163,184,0.6)', fontWeight: 500 }}>{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* ── Features ── */}
                <section style={{ padding: '0 6% 100px' }}>
                    <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                        <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: 56 } as React.CSSProperties}>
                            <h2 style={{
                                fontSize: 'clamp(28px, 4vw, 40px)',
                                fontWeight: 800, color: '#f1f5f9', marginBottom: 14,
                                letterSpacing: '-0.025em',
                            }}>
                                Kenapa Pilih e-Library?
                            </h2>
                            <p style={{ fontSize: 15, color: 'rgba(148,163,184,0.6)', maxWidth: 420, margin: '0 auto' }}>
                                Platform perpustakaan digital yang dirancang untuk pengalaman membaca terbaik
                            </p>
                        </motion.div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                            gap: 16, maxWidth: 1000, margin: '0 auto',
                        }}>
                            {features.map(f => (
                                <motion.div key={f.title} variants={fadeUp} className="feature-card">
                                    <div style={{
                                        width: 50, height: 50, borderRadius: 14,
                                        background: f.gradient,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        marginBottom: 18,
                                        boxShadow: `0 8px 24px ${f.glow}`,
                                    }}>
                                        <f.icon size={22} color="#fff" />
                                    </div>
                                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 8 }}>
                                        {f.title}
                                    </h3>
                                    <p style={{ fontSize: 13, color: 'rgba(148,163,184,0.6)', lineHeight: 1.7 }}>
                                        {f.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* ── CTA ── */}
                <section style={{ padding: '0 6% 100px' }}>
                    <motion.div
                        variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                        style={{
                            textAlign: 'center', maxWidth: 640, margin: '0 auto',
                            background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.08))',
                            border: '1px solid rgba(99,102,241,0.2)',
                            borderRadius: 28, padding: '60px 40px',
                            position: 'relative', overflow: 'hidden',
                        } as React.CSSProperties}
                    >
                        <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
                        <div style={{
                            width: 60, height: 60, borderRadius: 18,
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 20px',
                            boxShadow: '0 10px 30px rgba(99,102,241,0.4)',
                        }}>
                            <BookOpen size={28} color="#fff" />
                        </div>
                        <h2 style={{ fontSize: 28, fontWeight: 800, color: '#f1f5f9', marginBottom: 14, letterSpacing: '-0.025em' }}>
                            Mulai Petualangan Membacamu
                        </h2>
                        <p style={{ fontSize: 14, color: 'rgba(148,163,184,0.65)', marginBottom: 32, lineHeight: 1.7 }}>
                            Bergabung dengan {formatNumber(stats.total_users)} pembaca aktif dan akses{' '}
                            {formatNumber(stats.total_books)} koleksi buku digital secara gratis.
                        </p>
                        <Link href={auth.user ? '/dashboard' : '/register'} className="btn-primary">
                            {auth.user ? 'Ke Dashboard' : 'Daftar Sekarang — Gratis'} <ArrowRight size={16} />
                        </Link>
                    </motion.div>
                </section>

                {/* ── Footer ── */}
                <footer style={{
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    padding: '28px 6%',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    flexWrap: 'wrap', gap: 12,
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <BookOpen size={14} color="#fff" />
                        </div>
                        <span style={{ fontSize: 15, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.02em' }}>eLibrary</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'rgba(148,163,184,0.35)' }}>
                        © {new Date().getFullYear()} eLibrary — Perpustakaan Digital
                    </div>
                </footer>
            </div>
        </>
    );
}