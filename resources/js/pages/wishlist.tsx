import React from 'react';
import { Head, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'motion/react';
import {
    BookOpen, Star, Trash2,
    BookMarked, ChevronRight, ExternalLink,
} from 'lucide-react';

type WishlistItem = {
    id: number;
    book_id: string;
    title: string;
    author: string | null;
    cover: string | null;
    genre: string | null;
    year: string | null;
    preview_url: string | null;
    created_at: string;
};

type Props = {
    wishlists: WishlistItem[];
};

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};
const itemVariants = {
    hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.4, ease: 'easeOut' as const } },
    exit:   { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

const FALLBACK_COLORS = [
    '#1d4ed8','#0f766e','#7c3aed','#b45309',
    '#be123c','#15803d','#0369a1','#7e22ce',
];

function BookCover({ item, index }: { item: WishlistItem; index: number }) {
    const fallbackColor = FALLBACK_COLORS[index % FALLBACK_COLORS.length];

    if (item.cover) {
        return (
            <img
                src={item.cover}
                alt={item.title}
                style={{
                    width: 64, height: 90, objectFit: 'cover',
                    borderRadius: 8, flexShrink: 0,
                    boxShadow: '4px 6px 16px rgba(0,0,0,0.45)',
                } as React.CSSProperties}
            />
        );
    }

    return (
        <div style={{
            width: 64, height: 90, borderRadius: 8,
            background: fallbackColor, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '4px 6px 16px rgba(0,0,0,0.45)',
            position: 'relative', overflow: 'hidden',
        } as React.CSSProperties}>
            <div style={{ position: 'absolute', left: 7, top: 0, bottom: 0, width: 2, background: 'rgba(255,255,255,0.15)' }} />
            <BookOpen size={18} color="rgba(255,255,255,0.5)" />
        </div>
    );
}

export default function WishlistPage({ wishlists }: Props) {
    const handleRemove = (bookId: string) => {
        router.delete(`/wishlist/${bookId}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Wishlist Saya — e-Library" />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&display=swap');
                
                /* Grid 2 kolom */
                .wishlist-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 20px;
                }
                
                /* Responsif: HP jadi 1 kolom */
                @media (max-width: 768px) {
                    .wishlist-grid {
                        grid-template-columns: 1fr;
                        gap: 16px;
                    }
                }
            `}</style>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24,
                    maxWidth: 1200,
                    margin: '0 auto',
                } as React.CSSProperties}
            >
                {/* Header */}
                <motion.div variants={itemVariants}>
                    <div style={{
                        display: 'flex', alignItems: 'center',
                        justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
                    } as React.CSSProperties}>
                        <div>
                            <h1 style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: 26, fontWeight: 700, color: '#f1f5f9',
                                letterSpacing: '-0.01em', marginBottom: 4,
                                display: 'flex', alignItems: 'center', gap: 10,
                            } as React.CSSProperties}>
                                <Star size={22} color="#f59e0b" fill="#f59e0b" />
                                Wishlist Saya
                            </h1>
                            <p style={{ fontSize: 14, color: 'rgba(148,163,184,0.6)' } as React.CSSProperties}>
                                {wishlists.length} buku tersimpan
                            </p>
                        </div>
                        <a
                            href="/koleksi"
                            style={{
                                display: 'flex', alignItems: 'center', gap: 6,
                                padding: '9px 16px', borderRadius: 10,
                                background: 'rgba(59,130,246,0.15)',
                                border: '1px solid rgba(59,130,246,0.3)',
                                color: '#93c5fd', fontSize: 13, fontWeight: 600,
                                textDecoration: 'none',
                            } as React.CSSProperties}
                        >
                            <BookMarked size={15} />
                            Tambah dari Koleksi
                            <ChevronRight size={13} />
                        </a>
                    </div>
                </motion.div>

                {/* Empty state */}
                {wishlists.length === 0 && (
                    <motion.div
                        variants={itemVariants}
                        style={{
                            textAlign: 'center', padding: '64px 20px',
                            background: 'rgba(15,23,42,0.4)',
                            border: '1px solid rgba(59,130,246,0.08)',
                            borderRadius: 16,
                            color: 'rgba(148,163,184,0.4)',
                        } as React.CSSProperties}
                    >
                        <Star size={48} color="rgba(245,158,11,0.3)" style={{ margin: '0 auto 16px', display: 'block' }} />
                        <div style={{ fontSize: 16, fontWeight: 500, color: 'rgba(148,163,184,0.6)', marginBottom: 6 }}>
                            Wishlist kamu masih kosong
                        </div>
                        <div style={{ fontSize: 13, marginBottom: 20 }}>
                            Tambahkan buku dari rekomendasi atau halaman koleksi
                        </div>
                        <a
                            href="/koleksi"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                padding: '9px 20px', borderRadius: 10,
                                background: 'linear-gradient(90deg,#3b82f6,#2563eb)',
                                color: '#fff', fontSize: 13, fontWeight: 600,
                                textDecoration: 'none',
                            } as React.CSSProperties}
                        >
                            <BookMarked size={15} /> Jelajahi Koleksi
                        </a>
                    </motion.div>
                )}

                {/* Wishlist items - Grid 2 kolom */}
                <AnimatePresence>
                    {wishlists.length > 0 && (
                        <div className="wishlist-grid">
                            {wishlists.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    variants={itemVariants}
                                    layout
                                    exit="exit"
                                    style={{
                                        background: 'rgba(15,23,42,0.6)',
                                        border: '1px solid rgba(59,130,246,0.12)',
                                        borderRadius: 14,
                                        padding: '16px 18px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 16,
                                        backdropFilter: 'blur(10px)',
                                    } as React.CSSProperties}
                                >
                                    <BookCover item={item} index={index} />

                                    <div style={{ flex: 1, minWidth: 0 } as React.CSSProperties}>
                                        <div style={{
                                            fontSize: 15, fontWeight: 700, color: '#f1f5f9',
                                            marginBottom: 3, lineHeight: 1.3,
                                            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                                        } as React.CSSProperties}>
                                            {item.title}
                                        </div>
                                        <div style={{ fontSize: 12, color: 'rgba(148,163,184,0.6)', marginBottom: 8 }}>
                                            {item.author ?? 'Pengarang tidak diketahui'}
                                            {item.year ? ` · ${item.year}` : ''}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' } as React.CSSProperties}>
                                            {item.genre && (
                                                <span style={{
                                                    fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 20,
                                                    background: 'rgba(59,130,246,0.15)',
                                                    border: '1px solid rgba(59,130,246,0.25)',
                                                    color: '#93c5fd',
                                                } as React.CSSProperties}>{item.genre}</span>
                                            )}
                                            <span style={{ fontSize: 11, color: 'rgba(148,163,184,0.35)' }}>
                                                Ditambahkan {new Date(item.created_at).toLocaleDateString('id-ID', {
                                                    day: 'numeric', month: 'long', year: 'numeric',
                                                })}
                                            </span>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 } as React.CSSProperties}>
                                        {item.preview_url && (
                                            <a
                                                href={item.preview_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                title="Preview buku"
                                                style={{
                                                    width: 34, height: 34, borderRadius: 8,
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    background: 'rgba(99,102,241,0.1)',
                                                    border: '1px solid rgba(99,102,241,0.25)',
                                                    color: 'rgba(165,180,252,0.6)',
                                                    textDecoration: 'none',
                                                    transition: 'all 0.2s',
                                                } as React.CSSProperties}
                                                onMouseEnter={e => {
                                                    const el = e.currentTarget as HTMLElement;
                                                    el.style.color = '#a5b4fc';
                                                    el.style.background = 'rgba(99,102,241,0.2)';
                                                    el.style.borderColor = 'rgba(99,102,241,0.4)';
                                                }}
                                                onMouseLeave={e => {
                                                    const el = e.currentTarget as HTMLElement;
                                                    el.style.color = 'rgba(165,180,252,0.6)';
                                                    el.style.background = 'rgba(99,102,241,0.1)';
                                                    el.style.borderColor = 'rgba(99,102,241,0.25)';
                                                }}
                                            >
                                                <ExternalLink size={14} />
                                            </a>
                                        )}

                                        <button
                                            onClick={() => handleRemove(item.book_id)}
                                            title="Hapus dari wishlist"
                                            style={{
                                                width: 34, height: 34, borderRadius: 8,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                background: 'rgba(239,68,68,0.08)',
                                                border: '1px solid rgba(239,68,68,0.2)',
                                                color: '#f87171', cursor: 'pointer',
                                                transition: 'all 0.2s',
                                            } as React.CSSProperties}
                                            onMouseEnter={e => {
                                                const el = e.currentTarget as HTMLElement;
                                                el.style.background = 'rgba(239,68,68,0.18)';
                                                el.style.borderColor = 'rgba(239,68,68,0.4)';
                                            }}
                                            onMouseLeave={e => {
                                                const el = e.currentTarget as HTMLElement;
                                                el.style.background = 'rgba(239,68,68,0.08)';
                                                el.style.borderColor = 'rgba(239,68,68,0.2)';
                                            }}
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </AnimatePresence>
            </motion.div>
        </>
    );
}

WishlistPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Wishlist Saya', href: '/wishlist' },
    ],
};