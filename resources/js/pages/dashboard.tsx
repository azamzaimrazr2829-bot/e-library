import { Head, usePage, router } from '@inertiajs/react';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { dashboard } from '@/routes';
import {
    BookOpen, BookMarked, Star, Search,
    Plus, TrendingUp, Clock, ChevronRight,
    Sparkles, ExternalLink, Check, X,
    Grid3X3, LayoutList, Loader2,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
type Book = {
    id: string;
    title: string;
    author: string;
    genre: string;
    year: string;
    rating: number;
    cover: string | null;
    description: string;
    pages: number;
    preview_url: string | null;
};

type Props = {
    stats: { wishlist: number; read: number; reviews: number };
    recommended: Book[];
};

const PAGE_SIZE = 24;

const FALLBACK_COLORS = [
    '#1d4ed8','#0f766e','#7c3aed','#b45309',
    '#be123c','#15803d','#0369a1','#7e22ce',
    '#0e7490','#9a3412','#166534','#581c87',
];

// ─── Animation variants ───────────────────────────────────────────────────────
const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04, delayChildren: 0.02 } },
};
const fadeUp = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.36, ease: 'easeOut' as const } },
};

// ─── Book cover ───────────────────────────────────────────────────────────────
function BookCover({ book, index, w, h }: { book: Book; index: number; w: number; h: number }) {
    const [err, setErr] = useState(false);
    const color = FALLBACK_COLORS[index % FALLBACK_COLORS.length];

    if (book.cover && !err) {
        return (
            <img
                src={book.cover}
                alt={book.title}
                onError={() => setErr(true)}
                className="rounded-lg shrink-0 object-cover"
                style={{ width: w, height: h, boxShadow: '3px 4px 14px rgba(0,0,0,0.5)' }}
            />
        );
    }
    return (
        <div className="rounded-lg shrink-0 flex items-center justify-center relative overflow-hidden"
            style={{ width: w, height: h, background: color, boxShadow: '3px 4px 14px rgba(0,0,0,0.5)' }}
        >
            <div className="absolute left-1.5 top-0 bottom-0 w-0.5" style={{ background: 'rgba(255,255,255,0.15)' }} />
            <BookOpen size={w > 50 ? 18 : 13} color="rgba(255,255,255,0.5)" />
        </div>
    );
}

// ─── Stars ────────────────────────────────────────────────────────────────────
function Stars({ n }: { n: number }) {
    return (
        <div className="flex gap-0.5">
            {[1,2,3,4,5].map(i => (
                <Star key={i} size={10}
                    fill={i <= n ? '#fbbf24' : 'transparent'}
                    color={i <= n ? '#fbbf24' : 'rgba(148,163,184,0.2)'}
                />
            ))}
        </div>
    );
}

// ─── Stat card ────────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: number; color: string }) {
    return (
        <motion.div variants={fadeUp} whileHover={{ scale: 1.02 } as never}
            className="flex items-center gap-3 rounded-2xl p-4 backdrop-blur-md"
            style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(59,130,246,0.15)' } as React.CSSProperties}
        >
            <div className="flex items-center justify-center rounded-xl shrink-0"
                style={{ width: 44, height: 44, background: `${color}22`, border: `1px solid ${color}44` } as React.CSSProperties}
            >
                <Icon size={20} color={color} />
            </div>
            <div>
                <div className="text-2xl font-bold" style={{ color: '#f1f5f9', lineHeight: 1 }}>{value}</div>
                <div className="text-xs mt-1" style={{ color: 'rgba(148,163,184,0.65)' }}>{label}</div>
            </div>
        </motion.div>
    );
}

// ─── Grid card ────────────────────────────────────────────────────────────────
function GridCard({ book, index, wishlisted, onWishlist }: {
    book: Book; index: number; wishlisted: boolean; onWishlist: (b: Book) => void;
}) {
    return (
        <motion.div variants={fadeUp} whileHover={{ y: -3, transition: { duration: 0.15 } } as never}
            className="flex flex-col gap-2.5 rounded-2xl p-3 backdrop-blur-md"
            style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(59,130,246,0.1)', transition: 'border-color 0.2s' } as React.CSSProperties}
            onHoverStart={(e) => {
                const target = e.currentTarget as HTMLElement | null;
                if (target) target.style.borderColor = 'rgba(59,130,246,0.38)';
            }}
            onHoverEnd={(e) => {
                const target = e.currentTarget as HTMLElement | null;
                if (target) target.style.borderColor = 'rgba(59,130,246,0.1)';
            }}
        >
            <div className="flex gap-2.5 items-start">
                <BookCover book={book} index={index} w={60} h={86} />
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold leading-snug mb-1 line-clamp-2" style={{ color: '#f1f5f9' }}>
                        {book.title}
                    </p>
                    <p className="text-xs mb-1.5 truncate" style={{ color: 'rgba(148,163,184,0.6)', fontSize: 10 }}>
                        {book.author}
                    </p>
                    <div className="flex items-center gap-1 flex-wrap mb-1.5">
                        <span className="px-1.5 py-0.5 rounded-full font-medium truncate"
                            style={{ fontSize: 9, background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.22)', color: '#93c5fd', maxWidth: 88 } as React.CSSProperties}
                        >
                            {book.genre}
                        </span>
                        {book.year !== '-' && (
                            <span style={{ fontSize: 9, color: 'rgba(148,163,184,0.4)' }}>{book.year}</span>
                        )}
                    </div>
                    <Stars n={book.rating} />
                </div>
            </div>

            <p className="line-clamp-2 leading-relaxed" style={{ fontSize: 10, color: 'rgba(148,163,184,0.45)' }}>
                {book.description}
            </p>

            <div className="flex gap-1.5 mt-auto">
                <button
                    onClick={() => onWishlist(book)}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg font-semibold transition-all"
                    style={{
                        fontSize: 10,
                        background: wishlisted ? 'rgba(16,185,129,0.15)' : 'rgba(59,130,246,0.12)',
                        border: `1px solid ${wishlisted ? 'rgba(16,185,129,0.3)' : 'rgba(59,130,246,0.22)'}`,
                        color: wishlisted ? '#34d399' : '#93c5fd',
                    } as React.CSSProperties}
                >
                    {wishlisted ? <><Check size={10} />Tersimpan</> : <><Plus size={10} />Wishlist</>}
                </button>
                {book.preview_url && (
                    <a href={book.preview_url} target="_blank" rel="noopener noreferrer"
                        className="flex items-center px-2 rounded-lg transition-colors"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(148,163,184,0.4)' } as React.CSSProperties}
                        onMouseEnter={e => {
                            const target = e.currentTarget as HTMLElement | null;
                            if (target) target.style.color = '#93c5fd';
                        }}
                        onMouseLeave={e => {
                            const target = e.currentTarget as HTMLElement | null;
                            if (target) target.style.color = 'rgba(148,163,184,0.4)';
                        }}
                    >
                        <ExternalLink size={11} />
                    </a>
                )}
            </div>
        </motion.div>
    );
}

// ─── List row ─────────────────────────────────────────────────────────────────
function ListRow({ book, index, wishlisted, onWishlist }: {
    book: Book; index: number; wishlisted: boolean; onWishlist: (b: Book) => void;
}) {
    return (
        <motion.div variants={fadeUp}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all"
            style={{ background: 'rgba(15,23,42,0.55)', border: '1px solid rgba(59,130,246,0.09)' } as React.CSSProperties}
            whileHover={{ borderColor: 'rgba(59,130,246,0.3)', transition: { duration: 0.15 } } as never}
        >
            <BookCover book={book} index={index} w={40} h={56} />
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate" style={{ color: '#f1f5f9' }}>{book.title}</p>
                <p className="text-xs mt-0.5 truncate" style={{ color: 'rgba(148,163,184,0.6)' }}>{book.author} · {book.year}</p>
                <div className="flex items-center gap-2 mt-1">
                    <span className="px-1.5 py-0.5 rounded-full" style={{ fontSize: 9, background: 'rgba(59,130,246,0.13)', border: '1px solid rgba(59,130,246,0.2)', color: '#93c5fd' } as React.CSSProperties}>
                        {book.genre}
                    </span>
                    <Stars n={book.rating} />
                </div>
            </div>
            <div className="flex gap-1.5 shrink-0">
                <button onClick={() => onWishlist(book)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{
                        background: wishlisted ? 'rgba(16,185,129,0.13)' : 'rgba(59,130,246,0.12)',
                        border: `1px solid ${wishlisted ? 'rgba(16,185,129,0.28)' : 'rgba(59,130,246,0.22)'}`,
                        color: wishlisted ? '#34d399' : '#93c5fd',
                    } as React.CSSProperties}
                >
                    {wishlisted ? <><Check size={10} />Tersimpan</> : <><Plus size={10} />Wishlist</>}
                </button>
                {book.preview_url && (
                    <a href={book.preview_url} target="_blank" rel="noopener noreferrer"
                        className="flex items-center px-2 rounded-lg"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(148,163,184,0.4)' } as React.CSSProperties}
                        onMouseEnter={e => {
                            const target = e.currentTarget as HTMLElement | null;
                            if (target) target.style.color = '#93c5fd';
                        }}
                        onMouseLeave={e => {
                            const target = e.currentTarget as HTMLElement | null;
                            if (target) target.style.color = 'rgba(148,163,184,0.4)';
                        }}
                    >
                        <ExternalLink size={11} />
                    </a>
                )}
            </div>
        </motion.div>
    );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Dashboard({ stats, recommended }: Props) {
    const { auth } = usePage().props as Record<string, any>;
    const firstName = ((auth?.user?.name as string) ?? 'Pembaca').split(' ')[0];

    const [query, setQuery]             = useState('');
    const [view, setView]               = useState<'grid' | 'list'>('grid');
    const [visible, setVisible]         = useState(PAGE_SIZE);
    const [wishlisted, setWishlisted]   = useState<string[]>([]);
    const [searching, setSearching]     = useState(false);
    const [searchResults, setSearchResults] = useState<Book[] | null>(null);
    const [searchDone, setSearchDone]   = useState(false);

    const genres = useMemo(() => {
        const g = new Set(recommended.map(b => b.genre.split('/')[0].trim()));
        return ['Semua', ...Array.from(g).sort()];
    }, [recommended]);

    const [activeGenre, setActiveGenre] = useState('Semua');

    const source = searchResults ?? recommended;

    const filtered = useMemo(() => {
        if (searchResults) return source;
        if (activeGenre === 'Semua') return source;
        return source.filter(b => b.genre.toLowerCase().includes(activeGenre.toLowerCase()));
    }, [source, activeGenre, searchResults]);

    const paged   = filtered.slice(0, visible);
    const hasMore = visible < filtered.length;

    const doSearch = async () => {
        const q = query.trim();
        if (!q || searching) return;
        
        setSearching(true);
        setSearchDone(false);
        try {
            // Jika pakai Laravel API, pastikan route sudah benar di routes/api.php
            const res = await fetch(`/books/search?q=${encodeURIComponent(q)}`);
            if (res.ok) {
                const data: Book[] = await res.json();
                setSearchResults(data);
                setVisible(PAGE_SIZE);
            } else {
                setSearchResults([]);
            }
        } catch {
            setSearchResults([]);
        } finally {
            setSearching(false);
            setSearchDone(true);
        }
    };

    const clearSearch = () => {
        setQuery('');
        setSearchResults(null);
        setSearchDone(false);
        setVisible(PAGE_SIZE);
        setActiveGenre('Semua');
    };

    const handleWishlist = (book: Book) => {
        if (wishlisted.includes(book.id)) {
            router.delete(`/wishlist/${book.id}`, {
                preserveScroll: true,
                onSuccess: () => setWishlisted(p => p.filter(id => id !== book.id)),
            });
        } else {
            router.post('/wishlist', {
                book_id: book.id, title: book.title, author: book.author,
                cover: book.cover, genre: book.genre, year: book.year,
                preview_url: book.preview_url,
            }, {
                preserveScroll: true,
                onSuccess: () => setWishlisted(p => [...p, book.id]),
            });
        }
    };

    return (
        <>
            <Head title="Dashboard — e-Library" />
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&display=swap');
                .playfair { font-family: 'Playfair Display', serif; }
                .dash-input { background: none; border: none; outline: none; }
                .dash-input::placeholder { color: rgba(148,163,184,0.38); }
                .genre-pill { transition: all 0.15s ease; }
            `}</style>

            <motion.div variants={stagger} initial="hidden" animate="visible"
                className="flex flex-col gap-5 p-5"
            >
                {/* ── Greeting ── */}
                <motion.div variants={fadeUp} className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                        <h1 className="playfair text-2xl font-bold flex items-center gap-2" style={{ color: '#f1f5f9' }}>
                            Halo, {firstName}! <span>👋</span>
                        </h1>
                        <p className="text-sm mt-1" style={{ color: 'rgba(148,163,184,0.6)' }}>
                            Ada <strong style={{ color: '#60a5fa' }}>{recommended.length}</strong> buku menunggumu hari ini!
                        </p>
                    </div>
                    <a href="/wishlist"
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white no-underline shrink-0"
                        style={{ background: 'linear-gradient(90deg,#3b82f6,#2563eb)', boxShadow: '0 4px 14px rgba(59,130,246,0.3)' } as React.CSSProperties}
                    >
                        <BookMarked size={14} /> Lihat Wishlist
                    </a>
                </motion.div>

                {/* ── Stat cards ── */}
                <motion.div variants={stagger}
                    className="grid gap-3"
                    style={{ gridTemplateColumns: 'repeat(3,1fr)' } as React.CSSProperties}
                >
                    <StatCard icon={BookMarked} label="Total Wishlist" value={stats.wishlist} color="#3b82f6" />
                    <StatCard icon={BookOpen}   label="Buku Dibaca"    value={stats.read}     color="#0d9488" />
                    <StatCard icon={Star}       label="Ulasan Ditulis" value={stats.reviews}  color="#f59e0b" />
                </motion.div>

                {/* ── Search bar ── */}
                <motion.div variants={fadeUp} className="flex gap-2 items-center">
                    <div className="flex-1 flex items-center gap-2.5 rounded-xl px-4 py-2.5 backdrop-blur-md"
                        style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(59,130,246,0.18)' } as React.CSSProperties}
                    >
                        <Search size={15} color="rgba(148,163,184,0.45)" className="shrink-0" />
                        <input
                            type="text"
                            className="dash-input flex-1 text-sm"
                            style={{ color: '#e2e8f0', fontFamily: 'inherit' }}
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            onKeyDown={e => { if (e.key === 'Enter') doSearch(); }}
                            placeholder="Cari judul atau pengarang... tekan Enter atau klik Cari"
                        />
                        {(query || searchResults !== null) && (
                            <button onClick={clearSearch} className="shrink-0 flex items-center"
                                style={{ background: 'none', border: 'none', color: 'rgba(148,163,184,0.5)', cursor: 'pointer', padding: 0 }}
                            >
                                <X size={14} />
                            </button>
                        )}
                    </div>

                    <button
                        onClick={doSearch}
                        disabled={searching || !query.trim()}
                        className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold shrink-0 transition-all"
                        style={{
                            background: searching || !query.trim()
                                ? 'rgba(59,130,246,0.12)'
                                : 'linear-gradient(90deg,#3b82f6,#2563eb)',
                            border: '1px solid rgba(59,130,246,0.35)',
                            color: searching || !query.trim() ? '#93c5fd' : '#fff',
                            cursor: searching || !query.trim() ? 'not-allowed' : 'pointer',
                            boxShadow: searching || !query.trim() ? 'none' : '0 3px 12px rgba(59,130,246,0.3)',
                            fontFamily: 'inherit',
                        } as React.CSSProperties}
                    >
                        {searching
                            ? <><Loader2 size={14} className="animate-spin" /> Mencari...</>
                            : <><Search size={14} /> Cari</>
                        }
                    </button>

                    <div className="flex gap-1 p-1 rounded-xl backdrop-blur-md"
                        style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(59,130,246,0.15)' } as React.CSSProperties}
                    >
                        {(['grid', 'list'] as const).map(m => (
                            <button key={m} onClick={() => setView(m)}
                                className="flex items-center p-2 rounded-lg transition-all"
                                style={{
                                    background: view === m ? 'rgba(59,130,246,0.25)' : 'none',
                                    color: view === m ? '#93c5fd' : 'rgba(148,163,184,0.45)',
                                    border: 'none', cursor: 'pointer',
                                } as React.CSSProperties}
                            >
                                {m === 'grid' ? <Grid3X3 size={14} /> : <LayoutList size={14} />}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* ── Search result label ── */}
                <AnimatePresence>
                    {searchDone && (
                        <motion.div
                            initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            className="flex items-center gap-2 text-sm flex-wrap"
                            style={{ color: 'rgba(148,163,184,0.65)' } as React.CSSProperties}
                        >
                            <Search size={13} />
                            {filtered.length > 0
                                ? <>Ditemukan <strong style={{ color: '#93c5fd' }}>{filtered.length}</strong> buku untuk "<span style={{ color: '#60a5fa' }}>{query}</span>"</>
                                : <span style={{ color: '#f87171' }}>Buku "<strong>{query}</strong>" tidak tersedia / belum ada di koleksi kami.</span>
                            }
                            <button onClick={clearSearch}
                                className="text-xs px-2 py-0.5 rounded-md ml-1"
                                style={{ background: 'rgba(148,163,184,0.1)', border: '1px solid rgba(148,163,184,0.15)', color: 'rgba(148,163,184,0.6)', cursor: 'pointer', fontFamily: 'inherit' } as React.CSSProperties}
                            >
                                Kembali ke rekomendasi
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ── Genre pills ── */}
                {!searchResults && (
                    <motion.div variants={fadeUp} className="flex gap-2 flex-wrap items-center">
                        {genres.slice(0, 14).map(g => (
                            <button key={g}
                                className="genre-pill px-3.5 py-1 rounded-full text-xs font-medium"
                                onClick={() => { setActiveGenre(g); setVisible(PAGE_SIZE); }}
                                style={{
                                    border: `1px solid ${activeGenre === g ? 'rgba(59,130,246,0.55)' : 'rgba(59,130,246,0.13)'}`,
                                    background: activeGenre === g ? 'rgba(59,130,246,0.2)' : 'rgba(15,23,42,0.5)',
                                    color: activeGenre === g ? '#93c5fd' : 'rgba(148,163,184,0.55)',
                                    cursor: 'pointer', fontFamily: 'inherit',
                                } as React.CSSProperties}
                            >{g}</button>
                        ))}
                        <span className="ml-auto text-xs" style={{ color: 'rgba(148,163,184,0.4)' }}>
                            {filtered.length} buku
                        </span>
                    </motion.div>
                )}

                {/* ── Main content ── */}
                <div className="grid gap-5"
                    style={{ gridTemplateColumns: 'minmax(0,1fr) 260px', alignItems: 'start' } as React.CSSProperties}
                >
                    {/* Buku */}
                    <div>
                        <motion.div variants={fadeUp} className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <Sparkles size={15} color="#3b82f6" />
                                <span className="playfair text-base font-bold" style={{ color: '#f1f5f9' }}>
                                    {searchResults ? 'Hasil Pencarian' : 'Rekomendasi untuk Kamu'}
                                </span>
                            </div>
                            {!searchResults && (
                                <a href="/koleksi" className="flex items-center gap-1 text-xs no-underline" style={{ color: '#60a5fa' }}>
                                    Koleksi lengkap <ChevronRight size={12} />
                                </a>
                            )}
                        </motion.div>

                        <AnimatePresence mode="wait">
                            {filtered.length === 0 ? (
                                <motion.div key="empty"
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                    className="text-center py-14 rounded-2xl"
                                    style={{ background: 'rgba(15,23,42,0.4)', border: '1px solid rgba(59,130,246,0.08)', color: 'rgba(148,163,184,0.4)' } as React.CSSProperties}
                                >
                                    <BookOpen size={40} color="rgba(59,130,246,0.25)" className="mx-auto mb-3" />
                                    <p className="text-sm font-medium mb-1" style={{ color: 'rgba(148,163,184,0.6)' }}>
                                        {searchDone ? `Buku "${query}" tidak tersedia` : 'Tidak ada buku ditemukan'}
                                    </p>
                                    {searchDone && (
                                        <p className="text-xs" style={{ color: 'rgba(148,163,184,0.35)' }}>
                                            Coba kata kunci lain atau lihat koleksi lengkap kami
                                        </p>
                                    )}
                                </motion.div>
                            ) : view === 'grid' ? (
                                <motion.div key="grid" variants={stagger} initial="hidden" animate="visible" exit={{ opacity: 0 }}
                                    className="grid gap-3"
                                    style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(185px,1fr))' } as React.CSSProperties}
                                >
                                    {paged.map((b, i) => (
                                        <GridCard key={b.id} book={b} index={i}
                                            wishlisted={wishlisted.includes(b.id)}
                                            onWishlist={handleWishlist}
                                        />
                                    ))}
                                </motion.div>
                            ) : (
                                <motion.div key="list" variants={stagger} initial="hidden" animate="visible" exit={{ opacity: 0 }}
                                    className="flex flex-col gap-2"
                                >
                                    {paged.map((b, i) => (
                                        <ListRow key={b.id} book={b} index={i}
                                            wishlisted={wishlisted.includes(b.id)}
                                            onWishlist={handleWishlist}
                                        />
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {hasMore && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-5">
                                <button
                                    onClick={() => setVisible(v => v + PAGE_SIZE)}
                                    className="inline-flex items-center gap-2 px-7 py-2.5 rounded-xl text-sm font-semibold transition-all"
                                    style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.28)', color: '#93c5fd', cursor: 'pointer', fontFamily: 'inherit' } as React.CSSProperties}
                                    onMouseEnter={e => {
                                        const target = e.currentTarget as HTMLElement | null;
                                        if (target) target.style.background = 'rgba(59,130,246,0.22)';
                                    }}
                                    onMouseLeave={e => {
                                        const target = e.currentTarget as HTMLElement | null;
                                        if (target) target.style.background = 'rgba(59,130,246,0.12)';
                                    }}
                                >
                                    Tampilkan lebih banyak
                                    <span className="text-xs opacity-50">({visible}/{filtered.length})</span>
                                    <ChevronRight size={14} style={{ transform: 'rotate(90deg)' }} />
                                </button>
                            </motion.div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <motion.div variants={stagger}
                        className="flex flex-col gap-4 sticky top-4"
                    >
                        {/* Aktivitas */}
                        <motion.div variants={fadeUp} className="rounded-2xl p-4 backdrop-blur-md"
                            style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(59,130,246,0.15)' } as React.CSSProperties}
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <TrendingUp size={14} color="#3b82f6" />
                                <span className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>Aktivitas Bulan Ini</span>
                            </div>
                            {[
                                { label: 'Buku ditambahkan',    value: stats.wishlist, max: 20, color: '#3b82f6' },
                                { label: 'Buku selesai dibaca', value: stats.read,     max: 20, color: '#0d9488' },
                                { label: 'Ulasan ditulis',      value: stats.reviews,  max: 20, color: '#f59e0b' },
                            ].map(item => (
                                <div key={item.label} className="mb-3">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-xs" style={{ color: 'rgba(148,163,184,0.7)' }}>{item.label}</span>
                                        <span className="text-xs font-semibold" style={{ color: '#e2e8f0' }}>{item.value}</span>
                                    </div>
                                    <div className="h-1 rounded-full" style={{ background: 'rgba(148,163,184,0.08)' }}>
                                        <div className="h-full rounded-full transition-all duration-1000"
                                            style={{ background: item.color, width: `${Math.min((item.value / item.max) * 100, 100)}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* Quick links */}
                        <motion.div variants={fadeUp}>
                            <div className="flex items-center gap-2 mb-2.5">
                                <Clock size={14} color="#3b82f6" />
                                <span className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>Akses Cepat</span>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                {[
                                    { label: 'Semua koleksi buku',  href: '/koleksi',          icon: BookMarked },
                                    { label: 'Wishlist saya',       href: '/wishlist',          icon: Star },
                                    { label: 'Profil & pengaturan', href: '/settings/profile',  icon: BookOpen },
                                ].map(lnk => (
                                    <a key={lnk.href} href={lnk.href}
                                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs no-underline transition-all"
                                        style={{ background: 'rgba(15,23,42,0.4)', border: '1px solid rgba(59,130,246,0.08)', color: 'rgba(148,163,184,0.7)' } as React.CSSProperties}
                                        onMouseEnter={e => {
                                            const target = e.currentTarget as HTMLElement | null;
                                            if (target) {
                                                target.style.background = 'rgba(59,130,246,0.08)';
                                                target.style.borderColor = 'rgba(59,130,246,0.22)';
                                                target.style.color = '#93c5fd';
                                            }
                                        }}
                                        onMouseLeave={e => {
                                            const target = e.currentTarget as HTMLElement | null;
                                            if (target) {
                                                target.style.background = 'rgba(15,23,42,0.4)';
                                                target.style.borderColor = 'rgba(59,130,246,0.08)';
                                                target.style.color = 'rgba(148,163,184,0.7)';
                                            }
                                        }}
                                    >
                                        <lnk.icon size={13} />
                                        {lnk.label}
                                        <ChevronRight size={11} className="ml-auto opacity-35" />
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>
        </>
    );
}

Dashboard.layout = (page: React.ReactNode) => ({
    breadcrumbs: [{ title: 'Dashboard', href: dashboard() }],
    children: page,
});