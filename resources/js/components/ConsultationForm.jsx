import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import { trackPixelEvent, trackGaEvent } from '../utils/pixel';

export default function ConsultationForm({ defaultNeed = '' }) {
    const [form, setForm] = useState({
        name: '',
        business_type: '',
        need: defaultNeed,
        website_url: '', // honeypot
    });
    const [status, setStatus] = useState({ type: 'idle', message: '' });
    const [fieldErrors, setFieldErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateClient = () => {
        const errors = {};
        if (!form.name.trim() || form.name.trim().length < 2) {
            errors.name = 'Nama wajib diisi (minimal 2 karakter).';
        }
        if (!form.business_type.trim() || form.business_type.trim().length < 2) {
            errors.business_type = 'Jenis usaha wajib diisi.';
        }
        if (!form.need.trim() || form.need.trim().length < 5) {
            errors.need = 'Ceritakan kebutuhan Anda (minimal 5 karakter).';
        }
        return errors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errors = validateClient();
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) return;

        setIsSubmitting(true);
        setStatus({ type: 'idle', message: '' });

        try {
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
            const res = await window.axios.post('/konsultasi', form, {
                headers: csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {},
            });

            setStatus({
                type: 'success',
                message: res.data?.message || 'Permintaan konsultasi berhasil dikirim.',
            });
            trackPixelEvent('Lead', { source: 'consultation_form' });
            trackGaEvent('submit_lead_form', {
                business_type: form.business_type.trim().slice(0, 50),
            });
            setForm({ name: '', business_type: '', need: '', website_url: '' });
            setFieldErrors({});
        } catch (err) {
            const serverErrors = err.response?.data?.errors;
            if (serverErrors) {
                setFieldErrors({
                    name: serverErrors.name?.[0],
                    business_type: serverErrors.business_type?.[0],
                    need: serverErrors.need?.[0],
                });
            }
            setStatus({
                type: 'error',
                message:
                    err.response?.data?.message ||
                    'Pengiriman gagal. Silakan periksa isian Anda atau hubungi kami langsung via WhatsApp.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-5 text-left">
            {/* Honeypot anti-spam */}
            <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url">Website</label>
                <input
                    id="website_url"
                    name="website_url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website_url}
                    onChange={(e) => setForm({ ...form, website_url: e.target.value })}
                />
            </div>

            {status.type === 'success' && (
                <div className="p-4 bg-emerald-50 border-2 border-slate-900 text-emerald-900 text-base font-medium flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                </div>
            )}

            {status.type === 'error' && (
                <div className="p-4 bg-red-50 border-2 border-slate-900 text-red-900 text-base font-medium flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                </div>
            )}

            <div>
                <label htmlFor="lead-name" className="block text-base font-bold text-slate-900 mb-1.5">
                    Nama
                </label>
                <input
                    id="lead-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-3 bg-white border-2 border-slate-900 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {fieldErrors.name && (
                    <p className="mt-1 text-sm font-bold text-red-600">{fieldErrors.name}</p>
                )}
            </div>

            <div>
                <label htmlFor="lead-business" className="block text-base font-bold text-slate-900 mb-1.5">
                    Jenis Usaha
                </label>
                <input
                    id="lead-business"
                    type="text"
                    required
                    value={form.business_type}
                    onChange={(e) => setForm({ ...form, business_type: e.target.value })}
                    placeholder="Contoh: Kedai Kopi, Toko Bahan Bangunan, Klinik"
                    className="w-full px-4 py-3 bg-white border-2 border-slate-900 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {fieldErrors.business_type && (
                    <p className="mt-1 text-sm font-bold text-red-600">{fieldErrors.business_type}</p>
                )}
            </div>

            <div>
                <label htmlFor="lead-need" className="block text-base font-bold text-slate-900 mb-1.5">
                    Kebutuhan
                </label>
                <textarea
                    id="lead-need"
                    rows={3}
                    required
                    value={form.need}
                    onChange={(e) => setForm({ ...form, need: e.target.value })}
                    placeholder="Contoh: Ingin website company profile dengan tombol order WhatsApp, atau aplikasi kasir stok cabang."
                    className="w-full px-4 py-3 bg-white border-2 border-slate-900 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {fieldErrors.need && (
                    <p className="mt-1 text-sm font-bold text-red-600">{fieldErrors.need}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
                <Send size={18} />
                <span>{isSubmitting ? 'Mengirim...' : 'Kirim Permintaan Konsultasi'}</span>
            </button>

            <p className="text-sm text-slate-600 flex items-start gap-2 leading-relaxed">
                <ShieldCheck size={18} className="text-blue-600 shrink-0 mt-0.5" />
                <span>
                    Data yang Anda kirim hanya digunakan tim INXDVI untuk merespons konsultasi ini dan tidak dibagikan ke pihak lain.
                </span>
            </p>
        </form>
    );
}
