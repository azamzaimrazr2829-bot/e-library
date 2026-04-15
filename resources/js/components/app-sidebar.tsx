import { Link } from '@inertiajs/react';
import {
    BookOpen,
    FolderGit2,
    LayoutGrid,
    User,
    Settings,
    BookMarked,
} from 'lucide-react';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { edit as editProfile } from '@/routes/profile';
import { edit as editSettings } from '@/routes/appearance';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Beranda',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Wishlist',
        href: '/wishlist',
        icon: BookMarked,
    },
    {
        title: 'Profil',
        href: editProfile(),
        icon: User,
    },
    {
        title: 'Pengaturan',
        href: editSettings(),
        icon: Settings,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">

            {/* Header / Brand */}
            <SidebarHeader className="border-b border-sidebar-border/50 pb-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-900/40">
                                        <BookOpen
                                            className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                                            strokeWidth={2}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-0.5 leading-none">
                                        <div className="flex items-end gap-1">
                                            <span
                                                className="text-[15px] font-bold tracking-tight text-gray-900 dark:text-gray-50"
                                                style={{ fontFamily: 'Georgia, serif' }}
                                            >
                                                eLibrary
                                            </span>
                                            <div className="mb-0.5 flex items-end gap-0.5">
                                                <span className="block h-3 w-1 rounded-sm bg-emerald-500 dark:bg-emerald-400" />
                                                <span className="block h-2 w-1 rounded-sm bg-emerald-500 dark:bg-emerald-400 opacity-50" />
                                                <span className="block h-2.5 w-1 rounded-sm bg-emerald-500 dark:bg-emerald-400 opacity-30" />
                                            </div>
                                        </div>
                                        <span className="text-[9px] font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-500">
                                            Perpustakaan Digital
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            {/* Navigation */}
            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            {/* Footer: links + user dropdown */}
            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>

        </Sidebar>
    );
}

export default AppSidebar;