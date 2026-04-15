import { Link } from '@inertiajs/react';
import { Search, Bell, Moon, Sun, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { useAppearance } from '@/hooks/use-appearance';
import type { BreadcrumbItem } from '@/types';
import { cn } from '@/lib/utils';

interface AppHeaderProps {
    breadcrumbs?: BreadcrumbItem[];
}

export function AppHeader({ breadcrumbs = [] }: AppHeaderProps) {
    const [searchFocused, setSearchFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { appearance, updateAppearance } = useAppearance();

    const isDark = appearance === 'dark';

    return (
        <header className="sticky top-0 z-30 flex h-[52px] items-center gap-3 px-5 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-[12px] flex-shrink-0">
                <BookOpen
                    className="text-gray-400 dark:text-gray-600"
                    width={13}
                    height={13}
                    strokeWidth={2}
                />
                <span className="text-gray-300 dark:text-gray-700 text-[11px]">›</span>
                {breadcrumbs.map((crumb, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                        {i > 0 && (
                            <span className="text-gray-300 dark:text-gray-700 text-[11px]">›</span>
                        )}
                        {i === breadcrumbs.length - 1 ? (
                            <span
                                className="font-semibold text-gray-900 dark:text-gray-50"
                                style={{ fontFamily: 'Georgia, serif' }}
                            >
                                {crumb.title}
                            </span>
                        ) : (
                            <Link
                                href={typeof crumb.href === 'string' ? crumb.href : '#'}
                                className="text-gray-400 hover:text-emerald-600 dark:text-gray-500 dark:hover:text-emerald-400 transition-colors"
                            >
                                {crumb.title}
                            </Link>
                        )}
                    </span>
                ))}
            </nav>

            {/* Divider */}
            <div className="w-px h-4 bg-gray-200 dark:bg-gray-700 flex-shrink-0" />

            {/* Search */}
            <div className={cn(
                'flex items-center gap-2 h-[34px] px-3 rounded-[9px] border transition-all duration-200',
                searchFocused
                    ? 'w-72 border-emerald-400 bg-white dark:bg-gray-800 dark:border-emerald-600'
                    : 'w-52 border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/60'
            )}>
                <Search
                    className={cn(
                        'flex-shrink-0 transition-colors',
                        searchFocused
                            ? 'text-emerald-500 dark:text-emerald-400'
                            : 'text-gray-400 dark:text-gray-500'
                    )}
                    width={13}
                    height={13}
                    strokeWidth={2}
                />
                <input
                    type="text"
                    placeholder="Cari judul, pengarang, ISBN…"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                    className="w-full bg-transparent text-[12px] outline-none text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-600"
                />
                {searchQuery && (
                    <kbd className="flex-shrink-0 text-[10px] px-1.5 py-0.5 rounded border border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500 bg-white dark:bg-gray-700">
                        ↵
                    </kbd>
                )}
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Right actions */}
            <div className="flex items-center gap-1.5">

                {/* Dark / Light toggle */}
                <div className="flex items-center gap-0.5 p-1 rounded-[8px] border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                    <button
                        onClick={() => updateAppearance('dark')}
                        className={cn(
                            'flex items-center gap-1.5 px-2 py-1 rounded-[5px] text-[10px] font-semibold transition-all',
                            isDark
                                ? 'bg-gray-700 text-emerald-400'
                                : 'text-gray-400 hover:text-gray-600'
                        )}
                    >
                        <Moon width={11} height={11} />
                        Gelap
                    </button>
                    <button
                        onClick={() => updateAppearance('light')}
                        className={cn(
                            'flex items-center gap-1.5 px-2 py-1 rounded-[5px] text-[10px] font-semibold transition-all',
                            !isDark
                                ? 'bg-white text-emerald-700 border border-gray-200'
                                : 'text-gray-500 hover:text-gray-300'
                        )}
                    >
                        <Sun width={11} height={11} />
                        Terang
                    </button>
                </div>

                {/* Divider */}
                <div className="w-px h-4 bg-gray-200 dark:bg-gray-700" />

                {/* Notification */}
                <button
                    className="relative w-8 h-8 flex items-center justify-center rounded-[8px] text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition-all"
                    aria-label="Notifikasi"
                >
                    <Bell width={15} height={15} strokeWidth={2} />
                    <span className="absolute top-[7px] right-[7px] w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 border-2 border-white dark:border-gray-900" />
                </button>

            </div>
        </header>
    );
}

export default AppHeader;