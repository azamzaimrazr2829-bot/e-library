import { Form, Head } from '@inertiajs/react';
import { motion, AnimatePresence } from 'motion/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import { BookOpen } from 'lucide-react';

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
};

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
        },
    },
    exit: {
        transition: {
            staggerChildren: 0.05,
            staggerDirection: -1 as const,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 18,
        filter: 'blur(4px)',
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.45,
            ease: 'easeOut' as const,
        },
    },
    exit: {
        opacity: 0,
        y: -12,
        filter: 'blur(3px)',
        transition: {
            duration: 0.28,
            ease: 'easeIn' as const,
        },
    },
};

const bookVariants = {
    hidden: { opacity: 0, y: 20, scaleY: 0.5 },
    visible: (i: number) => ({
        opacity: 0.85,
        y: 0,
        scaleY: 1,
        transition: {
            delay: i * 0.05,
            duration: 0.4,
            ease: 'backOut' as const,
        },
    }),
    exit: (i: number) => ({
        opacity: 0,
        y: 20,
        transition: {
            delay: i * 0.025,
            duration: 0.2,
            ease: 'easeIn' as const,
        },
    }),
};

const books = [
    { h: 40, color: 'bg-blue-400' },
    { h: 56, color: 'bg-blue-900' },
    { h: 36, color: 'bg-blue-500' },
    { h: 48, color: 'bg-indigo-400' },
    { h: 32, color: 'bg-blue-300' },
    { h: 44, color: 'bg-blue-600' },
    { h: 40, color: 'bg-indigo-600' },
    { h: 52, color: 'bg-blue-700' },
    { h: 36, color: 'bg-indigo-300' },
    { h: 48, color: 'bg-blue-500' },
];

export default function Login({ status, canResetPassword, canRegister }: Props) {
    return (
        <>
            <Head title="Masuk — e-Library" />

            <style>{`
                .login-input::placeholder { color: rgba(156,163,175,0.5) !important; }
                .login-input:focus {
                    border-color: rgba(59,130,246,0.5) !important;
                    box-shadow: 0 0 0 3px rgba(59,130,246,0.1) !important;
                }
            `}</style>

            <AnimatePresence mode="wait">
                <motion.div
                    key="login-page"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="flex flex-col gap-5"
                >
                    {/* Status message */}
                    {status && (
                        <motion.div
                            variants={itemVariants}
                            className="rounded-lg border border-blue-800 bg-blue-950 px-4 py-3 text-center text-sm font-medium text-blue-400"
                        >
                            {status}
                        </motion.div>
                    )}

                    {/* Rak buku dekoratif — tema biru */}
                    <motion.div
                        variants={itemVariants}
                        className="flex items-end justify-center gap-1 mb-2"
                        aria-hidden
                    >
                        {books.map((book, i) => (
                            <motion.div
                                key={i}
                                custom={i}
                                variants={bookVariants}
                                className={`w-4 rounded-t-sm ${book.color}`}
                                style={{ height: book.h }}
                            />
                        ))}
                    </motion.div>

                    {/* Form */}
                    <Form
                        {...store.form()}
                        resetOnSuccess={['password']}
                    >
                        {({ processing, errors }) => (
                            <div className="flex flex-col gap-5">

                                {/* Email */}
                                <motion.div variants={itemVariants} className="grid gap-1.5">
                                    <Label htmlFor="email" className="text-sm font-medium text-gray-300">
                                        Alamat Email
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        placeholder="nama@email.com"
                                        className="h-11 rounded-lg bg-[#111111]/80 border border-gray-700 px-4 text-sm text-white login-input focus:border-blue-500 focus:ring-blue-500/20 transition-all duration-200"
                                    />
                                    <InputError message={errors.email} />
                                </motion.div>

                                {/* Password */}
                                <motion.div variants={itemVariants} className="grid gap-1.5">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password" className="text-sm font-medium text-gray-300">
                                            Password
                                        </Label>
                                        {canResetPassword && (
                                            <TextLink
                                                href={request()}
                                                className="text-xs text-gray-500 hover:text-blue-400 transition-colors"
                                                tabIndex={5}
                                            >
                                                Lupa password?
                                            </TextLink>
                                        )}
                                    </div>
                                    <PasswordInput
                                        id="password"
                                        name="password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        placeholder="••••••••"
                                        className="h-11 rounded-lg bg-[#111111]/80 border border-gray-700 px-4 text-sm text-white login-input focus:border-blue-500 focus:ring-blue-500/20 transition-all duration-200"
                                    />
                                    <InputError message={errors.password} />
                                </motion.div>

                                {/* Remember me */}
                                <motion.div variants={itemVariants} className="flex items-center gap-2.5">
                                    <Checkbox
                                        id="remember"
                                        name="remember"
                                        tabIndex={3}
                                        className="border-gray-600 data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500"
                                    />
                                    <Label
                                        htmlFor="remember"
                                        className="cursor-pointer text-sm text-gray-400"
                                    >
                                        Ingat saya
                                    </Label>
                                </motion.div>

                                {/* Submit */}
                                <motion.div variants={itemVariants}>
                                    <Button
                                        type="submit"
                                        tabIndex={4}
                                        disabled={processing}
                                        data-test="login-button"
                                        className="mt-1 h-11 w-full rounded-xl text-sm font-semibold text-white shadow-sm transition-all duration-200"
                                        style={{
                                            background: 'linear-gradient(90deg, #3b82f6, #2563eb)',
                                            boxShadow: '0 4px 20px rgba(59,130,246,0.3)',
                                        }}
                                    >
                                        {processing
                                            ? <><Spinner className="mr-2 size-4" /> Memproses...</>
                                            : <><BookOpen className="mr-2 size-4" /> Masuk ke Perpustakaan</>
                                        }
                                    </Button>
                                </motion.div>

                                {/* Divider */}
                                {canRegister && (
                                    <>
                                        <motion.div
                                            variants={itemVariants}
                                            className="relative flex items-center gap-3"
                                        >
                                            <div className="h-px flex-1 bg-gray-700" />
                                            <span className="text-xs text-gray-500">atau</span>
                                            <div className="h-px flex-1 bg-gray-700" />
                                        </motion.div>

                                        <motion.p
                                            variants={itemVariants}
                                            className="text-center text-sm text-gray-500"
                                        >
                                            Belum punya akun?{' '}
                                            <TextLink
                                                href={register()}
                                                tabIndex={6}
                                                style={{ color: '#3b82f6', fontWeight: 600 }}
                                            >
                                                Daftar sekarang
                                            </TextLink>
                                        </motion.p>
                                    </>
                                )}
                            </div>
                        )}
                    </Form>
                </motion.div>
            </AnimatePresence>
        </>
    );
}

Login.layout = {
    title: 'Masuk ke e-Library',
    description: 'Akses ribuan koleksi buku digitalmu',
};