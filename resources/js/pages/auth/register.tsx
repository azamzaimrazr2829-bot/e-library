import React, { useState } from 'react';
import { Form, Head } from '@inertiajs/react';
import { motion, AnimatePresence } from 'motion/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';
import { Mail, Lock, User, Chrome, Facebook, CheckCircle, XCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';

// ─── Animasi variants ────────────────────────────────────────────────────────

// Container: stagger semua anak-anaknya saat masuk & keluar
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.07,
            delayChildren: 0.05,
        },
    },
    exit: {
        transition: {
            staggerChildren: 0.04,
            staggerDirection: -1 as const,
        },
    },
};

// Tiap blok/item: slide dari bawah + fade + blur
const itemVariants = {
    hidden: {
        opacity: 0,
        y: 20,
        filter: 'blur(5px)',
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.42,
            ease: 'easeOut' as const,
        },
    },
    exit: {
        opacity: 0,
        y: -10,
        filter: 'blur(3px)',
        transition: {
            duration: 0.25,
            ease: 'easeIn' as const,
        },
    },
};

// ─── Modal ───────────────────────────────────────────────────────────────────

interface UnavailableFeatureModalProps {
    open: boolean;
    onClose: () => void;
}

function UnavailableFeatureModal({ open, onClose }: UnavailableFeatureModalProps) {
    if (!open) return null;
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)' }}
            onClick={onClose}
        >
            <div
                onClick={e => e.stopPropagation()}
                style={{
                    background: '#1a1a1a',
                    border: '1px solid rgba(59,130,246,0.2)',
                    borderRadius: 20,
                    padding: '36px 32px',
                    minWidth: 320, maxWidth: 380,
                    boxShadow: '0 32px 64px rgba(0,0,0,0.7), 0 0 0 1px rgba(59,130,246,0.08)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
                    animation: 'modalIn 0.22s cubic-bezier(.4,1.6,.6,1) both',
                }}
            >
                <div style={{
                    width: 56, height: 56, borderRadius: '50%',
                    background: 'rgba(59,130,246,0.1)',
                    border: '1px solid rgba(59,130,246,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="#3b82f6" strokeWidth="1.5"/>
                        <path d="M12 8v4" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
                        <circle cx="12" cy="16" r="1" fill="#3b82f6"/>
                    </svg>
                </div>
                <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 17, fontWeight: 600,
                    color: '#f3f4f6', textAlign: 'center',
                }}>Fitur Belum Tersedia</p>
                <p style={{ fontSize: 13, color: 'rgba(156,163,175,0.7)', textAlign: 'center', lineHeight: 1.6 }}>
                    Maaf, fitur ini belum tersedia saat ini.<br />Silakan daftarkan akun dengan email.
                </p>
                <button
                    onClick={onClose}
                    style={{
                        marginTop: 4, width: '100%',
                        padding: '10px 0', borderRadius: 10,
                        background: 'linear-gradient(90deg, #3b82f6, #2563eb)',
                        color: '#ffffff', fontWeight: 700, fontSize: 14,
                        border: 'none', cursor: 'pointer',
                        boxShadow: '0 4px 16px rgba(59,130,246,0.25)',
                        letterSpacing: '0.02em',
                    }}
                >
                    Mengerti
                </button>
            </div>
            <style>{`
                @keyframes modalIn {
                    from { opacity: 0; transform: scale(0.9) translateY(12px); }
                    to   { opacity: 1; transform: scale(1) translateY(0); }
                }
            `}</style>
        </div>
    );
}

// ─── Register Page ───────────────────────────────────────────────────────────

export default function Register() {
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [validation, setValidation] = useState({
        name: { isValid: false, message: '' },
        email: { isValid: false, message: '', isChecking: false },
        password: { isValid: false, message: '', criteria: [] as boolean[] },
        password_confirmation: { isValid: false, message: '' }
    });
    const [isCheckingEmail, setIsCheckingEmail] = useState(false);

    // Password criteria
    const passwordCriteria = [
        { test: (p: string) => p.length >= 8, label: 'Minimal 8 karakter' },
        { test: (p: string) => /[A-Z]/.test(p), label: 'Huruf besar' },
        { test: (p: string) => /[a-z]/.test(p), label: 'Huruf kecil' },
        { test: (p: string) => /[0-9]/.test(p), label: 'Angka' },
        { test: (p: string) => /[!@#$%^&*]/.test(p), label: 'Simbol (!@#$%^&*)' }
    ];

    // Cek email (simulasi)
    const checkEmailAvailability = async (email: string) => {
        setIsCheckingEmail(true);
        await new Promise(resolve => setTimeout(resolve, 500));
        const isValid = email.includes('@') && email.includes('.');
        setIsCheckingEmail(false);

        if (!isValid) {
            return { isValid: false, message: 'Format email tidak valid' };
        } else {
            return { isValid: true, message: 'Email tersedia' };
        }
    };

    // Handle input changes
    const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        switch (name) {
            case 'name':
                setValidation(prev => ({
                    ...prev,
                    name: {
                        isValid: value.trim().length >= 3,
                        message: value.trim().length < 3 ? 'Nama minimal 3 karakter' : ''
                    }
                }));
                break;

            case 'email':
                if (value) {
                    const result = await checkEmailAvailability(value);
                    setValidation(prev => ({
                        ...prev,
                        email: {
                            ...result,
                            isChecking: isCheckingEmail,
                            isValid: result.isValid
                        }
                    }));
                } else {
                    setValidation(prev => ({
                        ...prev,
                        email: { isValid: false, message: '', isChecking: false }
                    }));
                }
                break;

            case 'password':
                const criteriaResults = passwordCriteria.map(c => c.test(value));
                const allCriteriaMet = criteriaResults.every(Boolean);

                setValidation(prev => ({
                    ...prev,
                    password: {
                        isValid: allCriteriaMet,
                        message: '',
                        criteria: criteriaResults
                    }
                }));
                break;

            case 'password_confirmation':
                setValidation(prev => ({
                    ...prev,
                    password_confirmation: {
                        isValid: value === formData.password && value.length > 0,
                        message: value !== formData.password ? 'Password tidak cocok' : ''
                    }
                }));
                break;
        }
    };

    // Calculate progress steps
    const getProgressSteps = () => {
        return [
            {
                isCompleted: validation.name.isValid,
                isFilled: formData.name.length > 0,
                hasError: formData.name.length > 0 && !validation.name.isValid
            },
            {
                isCompleted: validation.email.isValid,
                isFilled: formData.email.length > 0,
                hasError: formData.email.length > 0 && !validation.email.isValid && validation.email.message !== ''
            },
            {
                isCompleted: validation.password.isValid,
                isFilled: formData.password.length > 0,
                hasError: formData.password.length > 0 && !validation.password.isValid
            },
            {
                isCompleted: validation.password_confirmation.isValid,
                isFilled: formData.password_confirmation.length > 0,
                hasError: formData.password_confirmation.length > 0 && !validation.password_confirmation.isValid
            }
        ];
    };

    const progressSteps = getProgressSteps();
    const completedSteps = progressSteps.filter(step => step.isCompleted).length;

    return (
        <>
            <Head title="Daftar — e-Library" />
            <UnavailableFeatureModal open={showModal} onClose={() => setShowModal(false)} />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
                .register-input::placeholder { color: rgba(156,163,175,0.5) !important; }
                .register-input:focus {
                    border-color: rgba(59,130,246,0.5) !important;
                    box-shadow: 0 0 0 3px rgba(59,130,246,0.1) !important;
                }
                .social-btn {
                    display: flex; align-items: center; justify-content: center; gap: 8px;
                    padding: 10px 0; border-radius: 12px; width: 100%;
                    font-size: 13px; font-weight: 500; cursor: pointer;
                    transition: all 0.2s;
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(59,130,246,0.2);
                    color: rgba(209,213,219,0.8);
                }
                .social-btn:hover {
                    background: rgba(59,130,246,0.08);
                    border-color: rgba(59,130,246,0.4);
                    color: #f3f4f6;
                }
                .social-btn:active { transform: scale(0.97); }
                .submit-btn {
                    width: 100%; padding: 12px 0; border-radius: 12px;
                    background: linear-gradient(90deg, #3b82f6, #2563eb);
                    color: #ffffff; font-weight: 600; font-size: 14px;
                    border: none; cursor: pointer; margin-top: 4px;
                    box-shadow: 0 4px 20px rgba(59,130,246,0.3);
                    transition: all 0.2s; letter-spacing: 0.02em;
                    display: flex; align-items: center; justify-content: center; gap: 6px;
                }
                .submit-btn:hover {
                    box-shadow: 0 6px 28px rgba(59,130,246,0.4);
                    transform: translateY(-1px);
                }
                .submit-btn:active { transform: translateY(0); }
                .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
            `}</style>

            {/* ── Animasi wrapper ── */}
            <AnimatePresence mode="wait">
                <motion.div
                    key="register-page"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="flex flex-col gap-6 w-full"
                >
                    <Form
                        {...store.form()}
                        resetOnSuccess={['password', 'password_confirmation']}
                        disableWhileProcessing
                        className="flex flex-col gap-6 w-full"
                    >
                        {({ processing, errors }) => (
                            <>
                                {/* Social buttons */}
                                <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <button type="button" className="social-btn" onClick={() => setShowModal(true)}>
                                        <Chrome className="h-4 w-4" />
                                        Google
                                    </button>
                                    <button type="button" className="social-btn" onClick={() => setShowModal(true)}>
                                        <Facebook className="h-4 w-4" />
                                        Facebook
                                    </button>
                                </motion.div>

                                {/* Divider */}
                                <motion.div variants={itemVariants} className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t border-gray-700" />
                                    </div>
                                    <div className="relative flex justify-center text-xs">
                                        <span className="bg-[#0a0a0a] px-4 text-gray-500">ATAU DENGAN EMAIL</span>
                                    </div>
                                </motion.div>

                                <div className="grid gap-5">
                                    {/* Nama Lengkap */}
                                    <motion.div variants={itemVariants} className="grid gap-1.5">
                                        <Label htmlFor="name" className="text-sm font-medium text-gray-300">
                                            Nama Lengkap
                                        </Label>
                                        <div className="relative">
                                            <User className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200 ${
                                                validation.name.isValid ? 'text-green-500' : 'text-gray-500'
                                            }`} />
                                            <Input
                                                id="name"
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                required
                                                autoFocus
                                                tabIndex={1}
                                                autoComplete="name"
                                                placeholder="Nama lengkap kamu"
                                                className={`pl-10 pr-10 bg-[#111111]/80 border ${
                                                    validation.name.isValid
                                                        ? 'border-green-500/50 focus:border-green-500 focus:ring-green-500/20'
                                                        : formData.name
                                                            ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                                                            : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500/20'
                                                } transition-all duration-200 text-white register-input`}
                                            />
                                            {formData.name && (
                                                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                                    {validation.name.isValid ? (
                                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                                    ) : (
                                                        <XCircle className="h-4 w-4 text-red-500" />
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                        {validation.name.message && (
                                            <p className="text-xs text-red-400 flex items-center gap-1 mt-1">
                                                <AlertCircle className="h-3 w-3" />
                                                {validation.name.message}
                                            </p>
                                        )}
                                        <InputError message={errors.name} className="mt-1" />
                                    </motion.div>

                                    {/* Email */}
                                    <motion.div variants={itemVariants} className="grid gap-1.5">
                                        <Label htmlFor="email" className="text-sm font-medium text-gray-300">
                                            Alamat Email
                                        </Label>
                                        <div className="relative">
                                            <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200 ${
                                                validation.email.isValid ? 'text-green-500' : 'text-gray-500'
                                            }`} />
                                            <Input
                                                id="email"
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                                tabIndex={2}
                                                autoComplete="email"
                                                placeholder="nama@email.com"
                                                className={`pl-10 pr-10 bg-[#111111]/80 border ${
                                                    validation.email.isValid
                                                        ? 'border-green-500/50 focus:border-green-500 focus:ring-green-500/20'
                                                        : formData.email && !validation.email.isChecking
                                                            ? validation.email.message && !validation.email.isValid
                                                                ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                                                                : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500/20'
                                                            : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500/20'
                                                } transition-all duration-200 text-white register-input`}
                                            />
                                            {formData.email && !validation.email.isChecking && (
                                                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                                    {validation.email.isValid ? (
                                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                                    ) : validation.email.message && (
                                                        <XCircle className="h-4 w-4 text-red-500" />
                                                    )}
                                                </div>
                                            )}
                                            {validation.email.isChecking && (
                                                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                                    <Spinner className="h-4 w-4" />
                                                </div>
                                            )}
                                        </div>
                                        {validation.email.message && validation.email.isValid && (
                                            <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
                                                <CheckCircle className="h-3 w-3" />
                                                {validation.email.message}
                                            </p>
                                        )}
                                        {validation.email.message && !validation.email.isValid && (
                                            <p className="text-xs text-red-400 flex items-center gap-1 mt-1">
                                                <AlertCircle className="h-3 w-3" />
                                                {validation.email.message}
                                            </p>
                                        )}
                                        <InputError message={errors.email} />
                                    </motion.div>

                                    {/* Password */}
                                    <motion.div variants={itemVariants} className="grid gap-1.5">
                                        <Label htmlFor="password" className="text-sm font-medium text-gray-300">
                                            Password
                                        </Label>
                                        <div className="relative">
                                            <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200 ${
                                                validation.password.isValid ? 'text-green-500' : 'text-gray-500'
                                            }`} />
                                            <Input
                                                id="password"
                                                name="password"
                                                type={showPassword ? "text" : "password"}
                                                value={formData.password}
                                                onChange={handleInputChange}
                                                required
                                                tabIndex={3}
                                                autoComplete="new-password"
                                                placeholder="Minimal 8 karakter"
                                                className={`pl-10 pr-10 bg-[#111111]/80 border ${
                                                    validation.password.isValid
                                                        ? 'border-green-500/50 focus:border-green-500 focus:ring-green-500/20'
                                                        : formData.password
                                                            ? 'border-gray-700 focus:border-blue-500 focus:ring-blue-500/20'
                                                            : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500/20'
                                                } transition-all duration-200 text-white register-input`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 focus:outline-none"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>

                                        {/* Password Criteria List */}
                                        {formData.password && (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                                                {passwordCriteria.map((criteria, index) => (
                                                    <div
                                                        key={index}
                                                        className={`flex items-center gap-2 text-xs transition-colors duration-200 ${
                                                            validation.password.criteria[index]
                                                                ? 'text-green-400'
                                                                : 'text-gray-500'
                                                        }`}
                                                    >
                                                        {validation.password.criteria[index] ? (
                                                            <CheckCircle className="h-3 w-3 flex-shrink-0" />
                                                        ) : (
                                                            <XCircle className="h-3 w-3 flex-shrink-0" />
                                                        )}
                                                        <span>{criteria.label}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        <InputError message={errors.password} />
                                    </motion.div>

                                    {/* Konfirmasi Password */}
                                    <motion.div variants={itemVariants} className="grid gap-1.5">
                                        <Label htmlFor="password_confirmation" className="text-sm font-medium text-gray-300">
                                            Konfirmasi Password
                                        </Label>
                                        <div className="relative">
                                            <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200 ${
                                                validation.password_confirmation.isValid ? 'text-green-500' : 'text-gray-500'
                                            }`} />
                                            <Input
                                                id="password_confirmation"
                                                name="password_confirmation"
                                                type={showConfirmPassword ? "text" : "password"}
                                                value={formData.password_confirmation}
                                                onChange={handleInputChange}
                                                required
                                                tabIndex={4}
                                                autoComplete="new-password"
                                                placeholder="Ulangi password"
                                                className={`pl-10 pr-10 bg-[#111111]/80 border ${
                                                    validation.password_confirmation.isValid
                                                        ? 'border-green-500/50 focus:border-green-500 focus:ring-green-500/20'
                                                        : formData.password_confirmation
                                                            ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                                                            : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500/20'
                                                } transition-all duration-200 text-white register-input`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 focus:outline-none"
                                            >
                                                {showConfirmPassword ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>
                                        {validation.password_confirmation.message && (
                                            <p className="text-xs text-red-400 flex items-center gap-1 mt-1">
                                                <AlertCircle className="h-3 w-3" />
                                                {validation.password_confirmation.message}
                                            </p>
                                        )}
                                        <InputError message={errors.password_confirmation} />
                                    </motion.div>

                                    {/* Progress Indicator */}
                                    <motion.div variants={itemVariants} className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs text-gray-500">Progress pendaftaran</span>
                                            <span className="text-xs font-medium text-blue-400">{completedSteps}/4 selesai</span>
                                        </div>
                                        <div className="flex gap-1 h-1.5">
                                            {progressSteps.map((step, index) => (
                                                <div
                                                    key={index}
                                                    className={`flex-1 h-full rounded-full transition-all duration-300 ${
                                                        step.isCompleted
                                                            ? 'bg-gradient-to-r from-green-500 to-emerald-400'
                                                            : step.hasError
                                                                ? 'bg-gradient-to-r from-red-500 to-rose-500'
                                                                : step.isFilled
                                                                    ? 'bg-yellow-500'
                                                                    : 'bg-gray-700'
                                                    }`}
                                                />
                                            ))}
                                        </div>
                                    </motion.div>

                                    {/* Submit Button */}
                                    <motion.div variants={itemVariants}>
                                        <button
                                            type="submit"
                                            className="submit-btn"
                                            tabIndex={5}
                                            disabled={processing || completedSteps < 4}
                                            data-test="register-user-button"
                                        >
                                            {processing && <Spinner className="size-4" />}
                                            {processing ? 'Mendaftarkan...' : 'Buat Akun'}
                                        </button>
                                    </motion.div>
                                </div>

                                <motion.p variants={itemVariants} className="text-center text-sm text-gray-500">
                                    Sudah punya akun?{' '}
                                    <TextLink
                                        href={login()}
                                        tabIndex={6}
                                        style={{ color: '#3b82f6', fontWeight: 600 }}
                                    >
                                        Masuk sekarang
                                    </TextLink>
                                </motion.p>

                                <motion.p variants={itemVariants} className="text-xs text-center text-gray-600">
                                    Dengan membuat akun, Anda menyetujui{' '}
                                    <a href="/terms" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
                                        Ketentuan
                                    </a>{' '}
                                    dan{' '}
                                    <a href="/privacy" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
                                        Kebijakan Privasi
                                    </a>
                                </motion.p>
                            </>
                        )}
                    </Form>
                </motion.div>
            </AnimatePresence>
        </>
    );
}

Register.layout = {
    title: 'Buat Akun Baru',
    description: 'Bergabunglah dan akses ribuan koleksi buku digital',
};