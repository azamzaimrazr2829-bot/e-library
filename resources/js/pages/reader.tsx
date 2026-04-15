import { Head, router } from '@inertiajs/react';
import { motion } from 'motion/react';
import {
    ArrowLeft, Star, BookOpen, Bookmark,
    PenLine, AlignLeft, ExternalLink,
    ChevronLeft, ChevronRight, Sun,
} from 'lucide-react';
import { useState } from 'react';

type ReaderProps = {
    book: {
        id: string;
        book_id: string;
        title: string;
        author: string | null;
        cover: string | null;
        genre: string | null;
        year: string | null;
        preview_url: string | null;
    };
    isWishlisted?: boolean;
};

const FALLBACK_COLORS = [
    '#1d4ed8','#0f766e','#7c3aed','#b45309',
    '#be123c','#15803d','#0369a1','#7e22ce',
];

export default function ReaderPage({ book, isWishlisted = false }: ReaderProps) {
    const [activeNav, setActiveNav] = useState<'read' | 'bookmark' | 'note' | 'toc'>('read');
    const [wishlisted, setWishlisted] = useState(isWishlisted);

    const fallbackColor = FALLBACK_COLORS[book.book_id?.charCodeAt(0) % FALLBACK_COLORS.length] ?? '#1d4ed8';

    const handleWishlist = () => {
        if (wishlisted) {
            router.delete(`/wishlist/${book.book_id}`, { preserveScroll: true });
        } else {
            router.post('/wishlist', {
                book_id: book.book_id,
                title: book.title,
                author: book.author,
                cover: book.cover,
                genre: book.genre,
                year: book.year,
                preview_url: book.preview_url,
            }, { preserveScroll: true });
        }
        setWishlisted(!wishlisted);
    };

    return (
        <>
            <Head title={`${book.title} — e-Library`} />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');

                * { box-sizing: border-box; margin: 0; padding: 0; }

                .reader-shell {
                    display: flex; flex-direction: column;
                    height: 100vh; background: #0b0f1c;
                    overflow: hidden; font-family: system-ui, sans-serif;
                }

                .reader-topbar {
                    display: flex; align-items: center;
                    justify-content: space-between;
                    padding: 12px 20px; background: #0b0f1c;
                    border-bottom: 0.5px solid rgba(255,255,255,0.07);
                    flex-shrink: 0; z-index: 10;
                }
                .topbar-left { display: flex; align-items: center; gap: 14px; }
                .back-btn {
                    display: flex; align-items: center; gap: 7px;
                    padding: 7px 14px; border-radius: 8px;
                    border: 0.5px solid rgba(255,255,255,0.1);
                    background: rgba(255,255,255,0.05);
                    color: rgba(255,255,255,0.5); font-size: 12px;
                    cursor: pointer; text-decoration: none; transition: all 0.2s;
                }
                .back-btn:hover { background: rgba(255,255,255,0.09); color: rgba(255,255,255,0.8); }
                .book-pill { display: flex; align-items: center; gap: 10px; }
                .book-pill-thumb {
                    width: 30px; height: 40px; border-radius: 4px;
                    overflow: hidden; flex-shrink: 0;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.4);
                }
                .book-pill-thumb img { width: 100%; height: 100%; object-fit: cover; }
                .book-pill-fallback {
                    width: 100%; height: 100%;
                    display: flex; align-items: center; justify-content: center;
                }
                .pill-title {
                    font-size: 13px; font-weight: 500;
                    color: rgba(255,255,255,0.85);
                    white-space: nowrap; overflow: hidden;
                    text-overflow: ellipsis; max-width: 240px;
                }
                .pill-sub { font-size: 11px; color: rgba(255,255,255,0.35); margin-top: 2px; }
                .topbar-right { display: flex; align-items: center; gap: 8px; }
                .icon-btn {
                    width: 34px; height: 34px; border-radius: 8px;
                    border: 0.5px solid rgba(255,255,255,0.09);
                    background: rgba(255,255,255,0.05);
                    display: flex; align-items: center; justify-content: center;
                    cursor: pointer; color: rgba(255,255,255,0.4); transition: all 0.2s;
                }
                .icon-btn:hover { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.75); }
                .wishlist-btn {
                    display: flex; align-items: center; gap: 7px;
                    padding: 7px 16px; border-radius: 8px;
                    font-size: 12px; font-weight: 500; cursor: pointer;
                    transition: all 0.2s;
                    border: 0.5px solid rgba(251,191,36,0.35);
                    background: rgba(251,191,36,0.1); color: #fbbf24;
                }
                .wishlist-btn.saved {
                    background: rgba(251,191,36,0.18);
                    border-color: rgba(251,191,36,0.5);
                }
                .wishlist-btn:hover { background: rgba(251,191,36,0.2); }

                .reader-body { display: flex; flex: 1; overflow: hidden; }

                .icon-sidebar {
                    width: 60px; background: #0b0f1c;
                    border-right: 0.5px solid rgba(255,255,255,0.06);
                    display: flex; flex-direction: column;
                    align-items: center; padding: 16px 0;
                    gap: 4px; flex-shrink: 0;
                }
                .sidebar-icon-btn {
                    width: 40px; height: 40px; border-radius: 10px;
                    display: flex; align-items: center; justify-content: center;
                    cursor: pointer; color: rgba(255,255,255,0.28);
                    border: 0.5px solid transparent; transition: all 0.2s;
                    background: transparent;
                }
                .sidebar-icon-btn:hover { color: rgba(255,255,255,0.6); background: rgba(255,255,255,0.06); }
                .sidebar-icon-btn.active {
                    color: #a5b4fc;
                    background: rgba(99,102,241,0.14);
                    border-color: rgba(99,102,241,0.28);
                }
                .sidebar-divider {
                    width: 28px; height: 0.5px;
                    background: rgba(255,255,255,0.07); margin: 6px 0;
                }

                .reader-center {
                    flex: 1; display: flex; flex-direction: column;
                    background: #111827; overflow: hidden;
                }
                .reader-bar {
                    display: flex; align-items: center;
                    justify-content: space-between;
                    padding: 9px 20px;
                    border-bottom: 0.5px solid rgba(255,255,255,0.05);
                    flex-shrink: 0;
                }
                .chapter-label {
                    font-size: 11px; color: rgba(255,255,255,0.28);
                    letter-spacing: 0.06em; text-transform: uppercase;
                }
                .view-toggle { display: flex; gap: 3px; }
                .view-btn {
                    padding: 4px 11px; border-radius: 6px;
                    font-size: 11px; cursor: pointer;
                    border: 0.5px solid transparent;
                    color: rgba(255,255,255,0.3); transition: all 0.2s;
                    background: transparent;
                }
                .view-btn.on {
                    background: rgba(255,255,255,0.08);
                    border-color: rgba(255,255,255,0.1);
                    color: rgba(255,255,255,0.7);
                }

                .page-area {
                    flex: 1; display: flex; align-items: center;
                    justify-content: center; padding: 28px 24px; overflow: hidden;
                }
                .page-card {
                    background: #faf9f6; border-radius: 8px;
                    width: 100%; max-width: 600px; height: 100%;
                    display: flex; flex-direction: column; overflow: hidden;
                    box-shadow: 0 8px 48px rgba(0,0,0,0.55);
                }
                .page-inner { flex: 1; padding: 44px 52px; overflow: hidden; }
                .chapter-title {
                    font-family: 'Playfair Display', serif;
                    font-size: 22px; font-weight: 600; color: #1e293b;
                    margin-bottom: 24px; padding-bottom: 20px;
                    border-bottom: 0.5px solid #e2e8f0; line-height: 1.3;
                }
                .page-text {
                    font-family: 'Lora', Georgia, serif;
                    font-size: 14.5px; color: #374151;
                    line-height: 2.05; text-align: justify;
                }
                .page-text p + p { margin-top: 18px; }

                .preview-notice {
                    margin-top: 36px; padding: 20px 24px;
                    background: #f0f4ff; border-radius: 10px;
                    border: 1px solid #c7d2fe;
                    display: flex; flex-direction: column;
                    align-items: flex-start; gap: 14px;
                }
                .notice-text {
                    font-family: 'Lora', Georgia, serif;
                    font-size: 13.5px; color: #4338ca; line-height: 1.7;
                }
                .open-gb-big {
                    display: inline-flex; align-items: center; gap: 8px;
                    padding: 10px 22px; border-radius: 8px;
                    background: #4f46e5; color: #fff;
                    font-size: 13px; font-weight: 500;
                    text-decoration: none; transition: all 0.2s;
                    font-family: system-ui, sans-serif;
                }
                .open-gb-big:hover { background: #4338ca; }

                .no-preview {
                    margin-top: 36px; padding: 20px 24px;
                    background: #fef9f0; border-radius: 10px;
                    border: 1px solid #fde68a;
                }
                .no-preview-text {
                    font-family: 'Lora', Georgia, serif;
                    font-size: 13.5px; color: #92400e; line-height: 1.7;
                }

                .page-footer {
                    padding: 14px 52px;
                    border-top: 0.5px solid #e2e8f0;
                    display: flex; align-items: center;
                    justify-content: space-between;
                    background: #f4f3ef; flex-shrink: 0;
                }
                .page-num {
                    font-family: 'Lora', Georgia, serif;
                    font-size: 11px; color: #94a3b8;
                }
                .page-dots { display: flex; gap: 5px; align-items: center; }
                .pdot {
                    width: 5px; height: 5px; border-radius: 50%;
                    background: #cbd5e1; transition: all 0.2s;
                }
                .pdot.on { background: #6366f1; width: 18px; border-radius: 3px; }

                .reader-bottom {
                    display: flex; align-items: center;
                    justify-content: space-between;
                    padding: 12px 20px;
                    border-top: 0.5px solid rgba(255,255,255,0.06);
                    background: #0b0f1c; flex-shrink: 0;
                }
                .nav-btn {
                    display: flex; align-items: center; gap: 6px;
                    padding: 8px 18px; border-radius: 8px;
                    font-size: 12px; font-weight: 500; cursor: pointer;
                    border: 0.5px solid rgba(255,255,255,0.1);
                    background: rgba(255,255,255,0.05);
                    color: rgba(255,255,255,0.45); transition: all 0.2s;
                }
                .nav-btn:hover { background: rgba(255,255,255,0.09); color: rgba(255,255,255,0.7); }
                .nav-btn.next {
                    background: rgba(99,102,241,0.16);
                    border-color: rgba(99,102,241,0.35); color: #a5b4fc;
                }
                .nav-btn.next:hover { background: rgba(99,102,241,0.25); }
                .progress-mid { flex: 1; margin: 0 20px; }
                .progress-track {
                    height: 3px; background: rgba(255,255,255,0.07);
                    border-radius: 2px;
                }
                .progress-fill {
                    height: 100%; width: 32%; background: #6366f1;
                    border-radius: 2px; transition: width 0.3s;
                }
                .progress-meta {
                    display: flex; justify-content: space-between; margin-top: 6px;
                }
                .progress-meta span { font-size: 10px; color: rgba(255,255,255,0.22); }

                .right-panel {
                    width: 210px; background: #0d1120;
                    border-left: 0.5px solid rgba(255,255,255,0.06);
                    display: flex; flex-direction: column;
                    flex-shrink: 0; overflow-y: auto;
                }
                .rp-section { padding: 16px; }
                .rp-label {
                    font-size: 10px; color: rgba(255,255,255,0.22);
                    text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 12px;
                }
                .cover-wrap {
                    width: 80px; height: 112px; border-radius: 6px;
                    margin: 0 auto 14px; overflow: hidden;
                    box-shadow: 4px 6px 20px rgba(0,0,0,0.5);
                }
                .cover-wrap img { width: 100%; height: 100%; object-fit: cover; }
                .cover-fallback {
                    width: 100%; height: 100%;
                    display: flex; align-items: center; justify-content: center;
                }
                .rp-book-title {
                    font-size: 13px; font-weight: 500;
                    color: rgba(255,255,255,0.8);
                    text-align: center; line-height: 1.4; margin-bottom: 4px;
                    font-family: 'Playfair Display', serif;
                }
                .rp-book-author {
                    font-size: 11px; color: rgba(255,255,255,0.3);
                    text-align: center; margin-bottom: 10px;
                }
                .genre-pill {
                    display: block; margin: 0 auto; width: fit-content;
                    font-size: 10px; padding: 3px 10px; border-radius: 20px;
                    background: rgba(99,102,241,0.15);
                    border: 0.5px solid rgba(99,102,241,0.3); color: #a5b4fc;
                }
                .rp-divider { height: 0.5px; background: rgba(255,255,255,0.06); }
                .stat-row {
                    display: flex; justify-content: space-between;
                    align-items: center; padding: 7px 0;
                    border-bottom: 0.5px solid rgba(255,255,255,0.05);
                }
                .stat-row:last-child { border: none; }
                .stat-l { font-size: 11px; color: rgba(255,255,255,0.28); }
                .stat-v { font-size: 11px; font-weight: 500; color: rgba(255,255,255,0.6); }
                .stat-v.accent { color: #818cf8; }
                .open-gb-side {
                    margin: 12px 16px 16px;
                    padding: 9px; border-radius: 8px;
                    border: 0.5px solid rgba(255,255,255,0.09);
                    background: rgba(255,255,255,0.04);
                    font-size: 12px; color: rgba(255,255,255,0.4);
                    cursor: pointer; text-align: center;
                    display: flex; align-items: center;
                    justify-content: center; gap: 6px;
                    text-decoration: none; transition: all 0.2s;
                }
                .open-gb-side:hover { background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.7); }
            `}</style>

            <motion.div
                className="reader-shell"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            >
                {/* Top bar */}
                <div className="reader-topbar">
                    <div className="topbar-left">
                        <a href="/wishlist" className="back-btn">
                            <ArrowLeft size={13} />
                            Kembali
                        </a>
                        <div className="book-pill">
                            <div className="book-pill-thumb">
                                {book.cover ? (
                                    <img src={book.cover} alt={book.title} />
                                ) : (
                                    <div className="book-pill-fallback" style={{ background: fallbackColor }}>
                                        <BookOpen size={12} color="rgba(255,255,255,0.5)" />
                                    </div>
                                )}
                            </div>
                            <div>
                                <div className="pill-title">{book.title}</div>
                                <div className="pill-sub">
                                    {book.author ?? 'Pengarang tidak diketahui'}
                                    {book.year ? ` · ${book.year}` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="topbar-right">
                        <div className="icon-btn" title="Pengaturan tampilan">
                            <Sun size={15} />
                        </div>
                        <button
                            className={`wishlist-btn${wishlisted ? ' saved' : ''}`}
                            onClick={handleWishlist}
                        >
                            <Star size={13} fill={wishlisted ? '#fbbf24' : 'none'} />
                            {wishlisted ? 'Tersimpan' : '+ Wishlist'}
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="reader-body">
                    {/* Icon sidebar */}
                    <div className="icon-sidebar">
                        {([
                            { key: 'read',     icon: BookOpen, label: 'Baca' },
                            { key: 'bookmark', icon: Bookmark, label: 'Bookmark' },
                            { key: 'note',     icon: PenLine,  label: 'Catatan' },
                        ] as const).map(({ key, icon: Icon, label }) => (
                            <button
                                key={key}
                                className={`sidebar-icon-btn${activeNav === key ? ' active' : ''}`}
                                title={label}
                                onClick={() => setActiveNav(key)}
                            >
                                <Icon size={17} />
                            </button>
                        ))}
                        <div className="sidebar-divider" />
                        <button
                            className={`sidebar-icon-btn${activeNav === 'toc' ? ' active' : ''}`}
                            title="Daftar isi"
                            onClick={() => setActiveNav('toc')}
                        >
                            <AlignLeft size={17} />
                        </button>
                    </div>

                    {/* Center reader */}
                    <div className="reader-center">
                        <div className="reader-bar">
                            <span className="chapter-label">Preview · Google Books</span>
                            <div className="view-toggle">
                                <button className="view-btn on">Halaman</button>
                                <button className="view-btn">Gulir</button>
                            </div>
                        </div>

                        <div className="page-area">
                            <div className="page-card">
                                <div className="page-inner">
                                    <div className="chapter-title">{book.title}</div>
                                    <div className="page-text">
                                        <p>
                                            {book.author
                                                ? `Ditulis oleh ${book.author}${book.year ? `, diterbitkan tahun ${book.year}` : ''}.`
                                                : 'Informasi pengarang tidak tersedia.'}
                                        </p>
                                        {book.genre && (
                                            <p>Genre: {book.genre}.</p>
                                        )}
                                    </div>

                                    {book.preview_url ? (
                                        <div className="preview-notice">
                                            <p className="notice-text">
                                                Preview buku ini tersedia di Google Books.
                                                Klik tombol di bawah untuk membaca langsung
                                                di platform Google Books secara gratis.
                                            </p>
                                            <a
                                                href={book.preview_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="open-gb-big"
                                            >
                                                <ExternalLink size={14} />
                                                Buka &amp; Baca di Google Books
                                            </a>
                                        </div>
                                    ) : (
                                        <div className="no-preview">
                                            <p className="no-preview-text">
                                                Preview untuk buku ini tidak tersedia.
                                                Coba cari buku ini langsung di Google Books
                                                atau toko buku terdekat.
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="page-footer">
                                    <span className="page-num">Info Buku</span>
                                    <div className="page-dots">
                                        <div className="pdot" />
                                        <div className="pdot on" />
                                        <div className="pdot" />
                                    </div>
                                    <span className="page-num">e-Library</span>
                                </div>
                            </div>
                        </div>

                        <div className="reader-bottom">
                            <button className="nav-btn">
                                <ChevronLeft size={14} />
                                Sebelumnya
                            </button>
                            <div className="progress-mid">
                                <div className="progress-track">
                                    <div className="progress-fill" />
                                </div>
                                <div className="progress-meta">
                                    <span>Awal</span>
                                    <span>32% dibaca</span>
                                    <span>Akhir</span>
                                </div>
                            </div>
                            <button className="nav-btn next">
                                Selanjutnya
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>

                    {/* Right info panel */}
                    <div className="right-panel">
                        <div className="rp-section">
                            <div className="rp-label">Info Buku</div>
                            <div className="cover-wrap">
                                {book.cover ? (
                                    <img src={book.cover} alt={book.title} />
                                ) : (
                                    <div className="cover-fallback" style={{ background: fallbackColor }}>
                                        <BookOpen size={24} color="rgba(255,255,255,0.4)" />
                                    </div>
                                )}
                            </div>
                            <div className="rp-book-title">{book.title}</div>
                            <div className="rp-book-author">
                                {book.author ?? 'Pengarang tidak diketahui'}
                            </div>
                            {book.genre && (
                                <span className="genre-pill">{book.genre}</span>
                            )}
                        </div>

                        <div className="rp-divider" />

                        <div className="rp-section">
                            <div className="rp-label">Detail</div>
                            {book.year && (
                                <div className="stat-row">
                                    <span className="stat-l">Tahun</span>
                                    <span className="stat-v">{book.year}</span>
                                </div>
                            )}
                            {book.genre && (
                                <div className="stat-row">
                                    <span className="stat-l">Genre</span>
                                    <span className="stat-v">{book.genre}</span>
                                </div>
                            )}
                            <div className="stat-row">
                                <span className="stat-l">Sumber</span>
                                <span className="stat-v">Google Books</span>
                            </div>
                            <div className="stat-row">
                                <span className="stat-l">Status</span>
                                <span className="stat-v accent">
                                    {wishlisted ? 'Tersimpan' : 'Belum disimpan'}
                                </span>
                            </div>
                        </div>

                        <div className="rp-divider" />

                        {book.preview_url && (
                            <a
                                href={book.preview_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="open-gb-side"
                            >
                                <ExternalLink size={13} />
                                Buka di Google Books
                            </a>
                        )}
                    </div>
                </div>
            </motion.div>
        </>
    );
}

ReaderPage.layout = (page: React.ReactNode) => page;