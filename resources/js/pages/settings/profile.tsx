import { Transition } from '@headlessui/react';
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import DeleteUser from '@/components/delete-user';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { edit } from '@/routes/profile';
import { send } from '@/routes/verification';
import {
    User, Mail, Lock, Camera, CheckCircle,
    Eye, EyeOff, ShieldCheck, Trash2, Save,
    BookOpen, Star, BookMarked, Edit3,
} from 'lucide-react';

// ─── Variants ─────────────────────────────────────────────────────────────────
const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};
const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(5px)' },
    visible: {
        opacity: 1, y: 0, filter: 'blur(0px)',
        transition: { duration: 0.44, ease: 'easeOut' as const },
    },
};
const tabVariants = {
    hidden: { opacity: 0, x: 12 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' as const } },
    exit: { opacity: 0, x: -12, transition: { duration: 0.2, ease: 'easeIn' as const } },
};

// ─── Input style ──────────────────────────────────────────────────────────────
const IS: React.CSSProperties = {
    background: 'rgba(15,23,42,0.7)',
    border: '1px solid rgba(59,130,246,0.2)',
    borderRadius: 10, color: '#e2e8f0',
    fontSize: 14, height: 42,
};

// ─── Field wrapper ────────────────────────────────────────────────────────────
function Field({ label, error, children }: {
    label: string; error?: string; children: React.ReactNode;
}) {
    return (
        <div style={{ display: 'grid', gap: 6 }}>
            <Label style={{ fontSize: 12, fontWeight: 500, color: 'rgba(148,163,184,0.75)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {label}
            </Label>
            {children}
            {error && <p style={{ fontSize: 12, color: '#f87171', marginTop: 2 }}>{error}</p>}
        </div>
    );
}

// ─── Password field ───────────────────────────────────────────────────────────
function PwField({ label, name, placeholder, error, show, onToggle }: {
    label: string; name: string; placeholder: string;
    error?: string; show: boolean; onToggle: () => void;
}) {
    return (
        <Field label={label} error={error}>
            <div style={{ position: 'relative' }}>
                <Lock size={14} style={{
                    position: 'absolute', left: 12, top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'rgba(148,163,184,0.35)', pointerEvents: 'none',
                }} />
                <Input
                    name={name}
                    type={show ? 'text' : 'password'}
                    placeholder={placeholder}
                    autoComplete={name === 'current_password' ? 'current-password' : 'new-password'}
                    className="profile-input"
                    style={{ ...IS, paddingLeft: 36, paddingRight: 40 }}
                />
                <button type="button" onClick={onToggle} style={{
                    position: 'absolute', right: 12, top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none', border: 'none',
                    color: 'rgba(148,163,184,0.45)', cursor: 'pointer',
                    display: 'flex', padding: 0,
                }}>
                    {show ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
            </div>
        </Field>
    );
}

// ─── Save button ──────────────────────────────────────────────────────────────
function SaveBtn({ processing, label, icon: Icon }: {
    processing: boolean; label: string; icon: React.ElementType;
}) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingTop: 4 }}>
            <button type="submit" disabled={processing} style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                padding: '10px 22px', borderRadius: 10,
                background: 'linear-gradient(90deg,#3b82f6,#2563eb)',
                color: 'white', fontSize: 13, fontWeight: 600,
                border: 'none', cursor: processing ? 'not-allowed' : 'pointer',
                opacity: processing ? 0.65 : 1,
                boxShadow: '0 4px 16px rgba(59,130,246,0.3)',
                transition: 'all 0.2s', fontFamily: 'inherit',
            }}
                onMouseEnter={e => { if (!processing) (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 24px rgba(59,130,246,0.45)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(59,130,246,0.3)'; }}
            >
                {processing ? <Spinner className="size-4" /> : <Icon size={14} />}
                {processing ? 'Menyimpan...' : label}
            </button>
        </div>
    );
}

// ─── Stat pill ────────────────────────────────────────────────────────────────
function StatPill({ icon: Icon, value, label, color }: {
    icon: React.ElementType; value: number; label: string; color: string;
}) {
    return (
        <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            padding: '16px 24px', borderRadius: 14, flex: 1,
            background: `${color}11`,
            border: `1px solid ${color}25`,
        }}>
            <Icon size={18} color={color} />
            <div style={{ fontSize: 22, fontWeight: 700, color: '#f1f5f9', lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 11, color: 'rgba(148,163,184,0.55)', textAlign: 'center' }}>{label}</div>
        </div>
    );
}

// ─── Section card ─────────────────────────────────────────────────────────────
function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
    return (
        <div style={{
            background: 'rgba(15,23,42,0.55)',
            border: '1px solid rgba(59,130,246,0.13)',
            borderRadius: 20, padding: '28px 30px',
            backdropFilter: 'blur(16px)',
            ...style,
        }}>
            {children}
        </div>
    );
}

function CardHead({ icon: Icon, title, subtitle }: {
    icon: React.ElementType; title: string; subtitle: string;
}) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{
                width: 40, height: 40, borderRadius: 11,
                background: 'rgba(59,130,246,0.12)',
                border: '1px solid rgba(59,130,246,0.22)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
                <Icon size={18} color="#60a5fa" />
            </div>
            <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#f1f5f9' }}>{title}</div>
                <div style={{ fontSize: 12, color: 'rgba(148,163,184,0.5)', marginTop: 1 }}>{subtitle}</div>
            </div>
        </div>
    );
}

// ─── Tab button ───────────────────────────────────────────────────────────────
function TabBtn({ active, onClick, icon: Icon, label }: {
    active: boolean; onClick: () => void;
    icon: React.ElementType; label: string;
}) {
    return (
        <button onClick={onClick} style={{
            display: 'flex', alignItems: 'center', gap: 7,
            padding: '9px 18px', borderRadius: 10, border: 'none',
            background: active ? 'rgba(59,130,246,0.2)' : 'transparent',
            color: active ? '#93c5fd' : 'rgba(148,163,184,0.55)',
            fontSize: 13, fontWeight: active ? 600 : 400,
            cursor: 'pointer', fontFamily: 'inherit',
            transition: 'all 0.18s',
            borderBottom: active ? '2px solid #3b82f6' : '2px solid transparent',
        }}
            onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = 'rgba(148,163,184,0.9)'; }}
            onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = 'rgba(148,163,184,0.55)'; }}
        >
            <Icon size={15} />
            {label}
        </button>
    );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage().props;
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'info' | 'security' | 'danger'>('info');
    const [showCPw, setShowCPw] = useState(false);
    const [showNPw, setShowNPw] = useState(false);
    const [showConPw, setShowConPw] = useState(false);

    const initials = auth.user.name
        .split(' ')
        .map((n: string) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setAvatarPreview(reader.result as string);
        reader.readAsDataURL(file);
    };

    return (
        <>
            <Head title="Profil Saya — e-Library" />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&display=swap');
                .profile-input { transition: border-color 0.2s, box-shadow 0.2s; }
                .profile-input:focus {
                    border-color: rgba(59,130,246,0.55) !important;
                    box-shadow: 0 0 0 3px rgba(59,130,246,0.1) !important;
                    outline: none;
                }
                .profile-input::placeholder { color: rgba(148,163,184,0.3); }
                .av-overlay { opacity: 0; transition: opacity 0.22s; }
                .av-wrap:hover .av-overlay { opacity: 1; }
            `}</style>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 24 }}
            >
                {/* ── Hero banner ── */}
                <motion.div variants={itemVariants}>
                    <div style={{
                        borderRadius: 24,
                        background: 'linear-gradient(135deg, rgba(37,99,235,0.35) 0%, rgba(79,70,229,0.25) 50%, rgba(15,23,42,0.4) 100%)',
                        border: '1px solid rgba(59,130,246,0.2)',
                        padding: '32px 36px',
                        display: 'flex', alignItems: 'flex-end', gap: 28,
                        flexWrap: 'wrap',
                        position: 'relative', overflow: 'hidden',
                        backdropFilter: 'blur(16px)',
                    }}>
                        {/* Background decorative circles */}
                        <div style={{
                            position: 'absolute', top: -60, right: -60,
                            width: 220, height: 220, borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
                            pointerEvents: 'none',
                        }} />
                        <div style={{
                            position: 'absolute', bottom: -40, left: '40%',
                            width: 160, height: 160, borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
                            pointerEvents: 'none',
                        }} />

                        {/* Avatar */}
                        <div
                            className="av-wrap"
                            style={{ position: 'relative', cursor: 'pointer', flexShrink: 0 }}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <div style={{
                                width: 96, height: 96, borderRadius: '50%',
                                background: avatarPreview ? 'transparent' : 'linear-gradient(135deg,#3b82f6,#1d4ed8)',
                                border: '3px solid rgba(96,165,250,0.5)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                overflow: 'hidden',
                                boxShadow: '0 0 32px rgba(59,130,246,0.3)',
                            }}>
                                {avatarPreview
                                    ? <img src={avatarPreview} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    : <span style={{ fontSize: 30, fontWeight: 700, color: 'white' }}>{initials}</span>
                                }
                            </div>
                            {/* Camera overlay */}
                            <div className="av-overlay" style={{
                                position: 'absolute', inset: 0, borderRadius: '50%',
                                background: 'rgba(0,0,0,0.55)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <Camera size={22} color="white" />
                            </div>
                            {/* Edit badge */}
                            <div style={{
                                position: 'absolute', bottom: 2, right: 2,
                                width: 26, height: 26, borderRadius: '50%',
                                background: '#3b82f6',
                                border: '2px solid rgba(15,23,42,0.8)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <Edit3 size={12} color="white" />
                            </div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                name="avatar"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={handleAvatarChange}
                            />
                        </div>

                        {/* Name & info */}
                        <div style={{ flex: 1, minWidth: 180 }}>
                            <div style={{
                                fontSize: 28, fontWeight: 700,
                                fontFamily: "'Playfair Display', serif",
                                color: '#f1f5f9', lineHeight: 1.1, marginBottom: 4,
                            }}>
                                {auth.user.name}
                            </div>
                            <div style={{ fontSize: 14, color: 'rgba(148,163,184,0.65)', marginBottom: 12 }}>
                                {auth.user.email}
                            </div>
                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                <span style={{
                                    padding: '4px 12px', borderRadius: 20,
                                    background: 'rgba(59,130,246,0.2)',
                                    border: '1px solid rgba(59,130,246,0.35)',
                                    fontSize: 12, fontWeight: 500, color: '#93c5fd',
                                }}>
                                    Member Aktif
                                </span>
                                <span style={{
                                    padding: '4px 12px', borderRadius: 20,
                                    background: 'rgba(16,185,129,0.12)',
                                    border: '1px solid rgba(16,185,129,0.25)',
                                    fontSize: 12, color: '#34d399',
                                }}>
                                    ✓ Email Terverifikasi
                                </span>
                            </div>
                        </div>

                        {/* Stats */}
                        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                            <StatPill icon={BookMarked} value={12} label="Wishlist"   color="#3b82f6" />
                            <StatPill icon={BookOpen}   value={34} label="Dibaca"     color="#0d9488" />
                            <StatPill icon={Star}       value={8}  label="Ulasan"     color="#f59e0b" />
                        </div>
                    </div>
                </motion.div>

                {/* ── Tab navigation ── */}
                <motion.div variants={itemVariants} style={{
                    display: 'flex', gap: 4,
                    borderBottom: '1px solid rgba(59,130,246,0.1)',
                    paddingBottom: 0,
                }}>
                    <TabBtn active={activeTab === 'info'}     onClick={() => setActiveTab('info')}     icon={User}       label="Informasi" />
                    <TabBtn active={activeTab === 'security'} onClick={() => setActiveTab('security')} icon={ShieldCheck} label="Keamanan"  />
                    <TabBtn active={activeTab === 'danger'}   onClick={() => setActiveTab('danger')}   icon={Trash2}     label="Hapus Akun" />
                </motion.div>

                {/* ── Tab content ── */}
                <AnimatePresence mode="wait">

                    {/* INFO TAB */}
                    {activeTab === 'info' && (
                        <motion.div key="info" variants={tabVariants} initial="hidden" animate="visible" exit="exit">
                            <Card>
                                <CardHead icon={User} title="Informasi Profil" subtitle="Perbarui nama, username, dan email kamu" />

                                <Form
                                    {...ProfileController.update.form()}
                                    options={{ preserveScroll: true }}
                                    style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
                                >
                                    {({ processing, recentlySuccessful, errors }) => (
                                        <>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                                <Field label="Nama Lengkap" error={errors.name}>
                                                    <div style={{ position: 'relative' }}>
                                                        <User size={14} style={{
                                                            position: 'absolute', left: 12, top: '50%',
                                                            transform: 'translateY(-50%)',
                                                            color: 'rgba(148,163,184,0.35)', pointerEvents: 'none',
                                                        }} />
                                                        <Input
                                                            id="name" name="name"
                                                            defaultValue={auth.user.name}
                                                            required autoComplete="name"
                                                            placeholder="Nama lengkap"
                                                            className="profile-input"
                                                            style={{ ...IS, paddingLeft: 36 }}
                                                        />
                                                    </div>
                                                    <InputError message={errors.name} />
                                                </Field>

                                                <Field label="Username" error={(errors as any).username}>
                                                    <div style={{ position: 'relative' }}>
                                                        <span style={{
                                                            position: 'absolute', left: 13, top: '50%',
                                                            transform: 'translateY(-50%)',
                                                            fontSize: 15, color: 'rgba(148,163,184,0.4)',
                                                            pointerEvents: 'none', fontWeight: 500,
                                                        }}>@</span>
                                                        <Input
                                                            id="username" name="username"
                                                            defaultValue={(auth.user as any).username ?? ''}
                                                            placeholder="username"
                                                            className="profile-input"
                                                            style={{ ...IS, paddingLeft: 30 }}
                                                        />
                                                    </div>
                                                </Field>
                                            </div>

                                            <Field label="Alamat Email" error={errors.email}>
                                                <div style={{ position: 'relative' }}>
                                                    <Mail size={14} style={{
                                                        position: 'absolute', left: 12, top: '50%',
                                                        transform: 'translateY(-50%)',
                                                        color: 'rgba(148,163,184,0.35)', pointerEvents: 'none',
                                                    }} />
                                                    <Input
                                                        id="email" type="email" name="email"
                                                        defaultValue={auth.user.email}
                                                        required autoComplete="username"
                                                        placeholder="Email address"
                                                        className="profile-input"
                                                        style={{ ...IS, paddingLeft: 36 }}
                                                    />
                                                </div>
                                                <InputError message={errors.email} />
                                            </Field>

                                            {mustVerifyEmail && auth.user.email_verified_at === null && (
                                                <div style={{
                                                    padding: '12px 16px', borderRadius: 10,
                                                    background: 'rgba(251,191,36,0.07)',
                                                    border: '1px solid rgba(251,191,36,0.18)',
                                                    fontSize: 13, color: 'rgba(251,191,36,0.75)',
                                                }}>
                                                    Email belum terverifikasi.{' '}
                                                    <Link href={send()} as="button"
                                                        style={{ color: '#fbbf24', fontWeight: 600, textDecoration: 'underline' }}
                                                    >
                                                        Kirim ulang verifikasi
                                                    </Link>
                                                    {status === 'verification-link-sent' && (
                                                        <div style={{ marginTop: 6, color: '#4ade80' }}>
                                                            Link verifikasi dikirim!
                                                        </div>
                                                    )}
                                                </div>
                                            )}

                                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                <SaveBtn processing={processing} label="Simpan Perubahan" icon={Save} />
                                                <Transition
                                                    show={recentlySuccessful}
                                                    enter="transition ease-out duration-200"
                                                    enterFrom="opacity-0 translate-y-1"
                                                    leave="transition ease-in duration-150"
                                                    leaveTo="opacity-0"
                                                >
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#4ade80' }}>
                                                        <CheckCircle size={14} /> Tersimpan!
                                                    </div>
                                                </Transition>
                                            </div>
                                        </>
                                    )}
                                </Form>
                            </Card>
                        </motion.div>
                    )}

                    {/* SECURITY TAB */}
                    {activeTab === 'security' && (
                        <motion.div key="security" variants={tabVariants} initial="hidden" animate="visible" exit="exit">
                            <Card>
                                <CardHead icon={ShieldCheck} title="Keamanan Akun" subtitle="Ganti password untuk menjaga keamanan akunmu" />

                                <Form
                                    action="/user/password"
                                    method="put"
                                    options={{ preserveScroll: true }}
                                    resetOnSuccess={['current_password', 'password', 'password_confirmation']}
                                    style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
                                >
                                    {({ processing, recentlySuccessful, errors }) => (
                                        <>
                                            <PwField
                                                label="Password Saat Ini"
                                                name="current_password"
                                                placeholder="Password saat ini"
                                                error={errors.current_password}
                                                show={showCPw}
                                                onToggle={() => setShowCPw(v => !v)}
                                            />
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                                <PwField
                                                    label="Password Baru"
                                                    name="password"
                                                    placeholder="Min. 8 karakter"
                                                    error={errors.password}
                                                    show={showNPw}
                                                    onToggle={() => setShowNPw(v => !v)}
                                                />
                                                <PwField
                                                    label="Konfirmasi Password"
                                                    name="password_confirmation"
                                                    placeholder="Ulangi password baru"
                                                    error={errors.password_confirmation}
                                                    show={showConPw}
                                                    onToggle={() => setShowConPw(v => !v)}
                                                />
                                            </div>

                                            {/* Tips */}
                                            <div style={{
                                                padding: '12px 16px', borderRadius: 10,
                                                background: 'rgba(59,130,246,0.06)',
                                                border: '1px solid rgba(59,130,246,0.14)',
                                                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 20px',
                                            }}>
                                                {['Min. 8 karakter', 'Huruf besar & kecil', 'Minimal 1 angka', 'Minimal 1 simbol'].map(tip => (
                                                    <div key={tip} style={{ fontSize: 12, color: 'rgba(148,163,184,0.55)', display: 'flex', alignItems: 'center', gap: 6 }}>
                                                        <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(59,130,246,0.4)', flexShrink: 0 }} />
                                                        {tip}
                                                    </div>
                                                ))}
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                <SaveBtn processing={processing} label="Ubah Password" icon={ShieldCheck} />
                                                <Transition
                                                    show={recentlySuccessful}
                                                    enter="transition ease-out duration-200"
                                                    enterFrom="opacity-0"
                                                    leave="transition ease-in duration-150"
                                                    leaveTo="opacity-0"
                                                >
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#4ade80' }}>
                                                        <CheckCircle size={14} /> Password diperbarui!
                                                    </div>
                                                </Transition>
                                            </div>
                                        </>
                                    )}
                                </Form>
                            </Card>
                        </motion.div>
                    )}

                    {/* DANGER TAB */}
                    {activeTab === 'danger' && (
                        <motion.div key="danger" variants={tabVariants} initial="hidden" animate="visible" exit="exit">
                            <div style={{
                                background: 'rgba(239,68,68,0.05)',
                                border: '1px solid rgba(239,68,68,0.18)',
                                borderRadius: 20, padding: '28px 30px',
                                backdropFilter: 'blur(16px)',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                                    <div style={{
                                        width: 40, height: 40, borderRadius: 11,
                                        background: 'rgba(239,68,68,0.1)',
                                        border: '1px solid rgba(239,68,68,0.22)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                    }}>
                                        <Trash2 size={18} color="#f87171" />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 15, fontWeight: 600, color: '#fca5a5' }}>Hapus Akun</div>
                                        <div style={{ fontSize: 12, color: 'rgba(252,165,165,0.45)', marginTop: 1 }}>
                                            Tindakan ini permanen dan tidak dapat dibatalkan
                                        </div>
                                    </div>
                                </div>

                                {/* Warning box */}
                                <div style={{
                                    padding: '14px 16px', borderRadius: 12, marginBottom: 20,
                                    background: 'rgba(239,68,68,0.08)',
                                    border: '1px solid rgba(239,68,68,0.15)',
                                    fontSize: 13, color: 'rgba(252,165,165,0.65)',
                                    lineHeight: 1.6,
                                }}>
                                    ⚠️ Setelah akun dihapus, semua data termasuk wishlist, riwayat baca, dan ulasan akan hilang permanen. Pastikan kamu sudah yakin sebelum melanjutkan.
                                </div>

                                <DeleteUser />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </>
    );
}

Profile.layout = {
    breadcrumbs: [{ title: 'Profil Saya', href: edit() }],
};