import { FormEvent, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { GREEN_PRODUCTS, TESTIMONIALS } from '../data/campaignData';

interface CampaignPledgeSectionProps {
  selectedProductIds: string[];
}

interface FormState {
  fullName: string;
  email: string;
  city: string;
  interest: string;
  agreedPledge: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  city?: string;
  agreedPledge?: string;
}

export function CampaignPledgeSection({ selectedProductIds }: CampaignPledgeSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    city: '',
    interest: 'Panduan Audit Hemat Listrik',
    agreedPledge: true,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const selectedProductNames = useMemo(
    () =>
      GREEN_PRODUCTS.filter((p) => selectedProductIds.includes(p.id)).map((p) => p.name),
    [selectedProductIds]
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Masukkan nama lengkap minimal 2 karakter.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Masukkan alamat email yang valid (contoh: nama@domain.id).';
    }
    if (form.city.trim().length < 2) {
      next.city = 'Masukkan kota atau kabupaten tempat tinggal Anda.';
    }
    if (!form.agreedPledge) {
      next.agreedPledge = 'Centang komitmen hemat energi untuk bergabung dalam kampanye.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({
      fullName: '',
      email: '',
      city: '',
      interest: 'Panduan Audit Hemat Listrik',
      agreedPledge: true,
    });
  };

  return (
    <section id="ikrar" className="py-16 lg:py-24 bg-[#111C18] text-[#F4F7F5]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Campaign Story & Attributable Testimonials */}
          <div className="lg:col-span-6 space-y-10">
            <div>
              <p className="text-xs font-medium tracking-[0.01em] text-[#8AD0B1] mb-3">
                Gerakan Rumah Hemat Energi · Indonesia 2026
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Mulai transisi energi bersih dari meteran listrik rumah Anda
              </h2>
              <p className="mt-4 text-base leading-[1.65] tracking-[0.01em] text-[#C5D3CC]">
                Daftarkan komitmen hemat energi keluarga Anda untuk menerima panduan audit listrik
                mandiri dan rekomendasi spesifikasi lampu LED, smart home, atau PLTS atap sesuai
                golongan daya rumah.
              </p>
            </div>

            <div className="space-y-6 pt-4 border-t border-white/15">
              {TESTIMONIALS.map((item) => (
                <figure key={item.name} className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-mono tabular-nums">
                    <span className="text-[#8AD0B1] font-medium">
                      {item.beforeMetric} &rarr; {item.afterMetric}
                    </span>
                    <span className="text-[#9EB1A7]">{item.city}</span>
                  </div>
                  <blockquote className="text-sm leading-[1.65] tracking-[0.01em] text-[#E4ECE7]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="text-xs text-[#9EB1A7]">
                    <span className="font-semibold text-white">{item.name}</span> · {item.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Right Column: Validated Campaign Pledge & Audit Form */}
          <div className="lg:col-span-6 bg-[#182822] border border-white/12 rounded-2xl p-6 lg:p-8">
            {submitted ? (
              <div className="py-6 space-y-5">
                <div className="flex items-center gap-3 text-[#8AD0B1]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-white">
                    Komitmen Anda tercatat
                  </h3>
                </div>

                <p className="text-sm leading-[1.65] text-[#D1DDD6]">
                  Terima kasih, <span className="font-semibold text-white">{form.fullName}</span>{' '}
                  dari <span className="font-semibold text-white">{form.city}</span>. Panduan{' '}
                  <span className="font-semibold text-white">{form.interest}</span> telah disiapkan
                  untuk dikirim ke <span className="font-mono text-[#8AD0B1]">{form.email}</span>.
                </p>

                {selectedProductNames.length > 0 && (
                  <div className="pt-4 border-t border-white/12">
                    <p className="text-xs font-semibold text-[#8AD0B1] mb-2">
                      Perangkat yang Anda sertakan dalam simulasi:
                    </p>
                    <ul className="space-y-1 text-xs text-[#D1DDD6]">
                      {selectedProductNames.map((name) => (
                        <li key={name}>· {name}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 text-sm font-semibold text-[#111C18] bg-white hover:bg-[#E7EFEA] rounded-lg transition-colors cursor-pointer"
                  >
                    Daftarkan Anggota Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-white/12">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Ikut Ikrar &amp; Terima Panduan Gratis
                  </h3>
                  <p className="text-xs text-[#9EB1A7] mt-1">
                    Tanpa biaya · Tanpa spam · Berisi lembar cek efisiensi listrik 30 hari
                  </p>
                </div>

                {selectedProductNames.length > 0 && (
                  <div className="rounded-lg bg-[#111C18] border border-white/12 p-3.5 text-xs text-[#C5D3CC]">
                    <span className="font-semibold text-[#8AD0B1]">
                      Paket pilihan terlampir ({selectedProductNames.length}):
                    </span>{' '}
                    {selectedProductNames.join(', ')}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="pledge-name"
                    className="block text-xs font-semibold text-[#E4ECE7] mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="pledge-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-3 text-sm bg-[#111C18] text-white placeholder:text-[#788D83] border border-white/20 focus:border-[#8AD0B1] focus:outline-none rounded-lg transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FBBF24]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pledge-email"
                      className="block text-xs font-semibold text-[#E4ECE7] mb-1.5"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="pledge-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="nama@email.id"
                      className="w-full px-4 py-3 text-sm bg-[#111C18] text-white placeholder:text-[#788D83] border border-white/20 focus:border-[#8AD0B1] focus:outline-none rounded-lg transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FBBF24]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pledge-city"
                      className="block text-xs font-semibold text-[#E4ECE7] mb-1.5"
                    >
                      Kota / Kabupaten
                    </label>
                    <input
                      id="pledge-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => {
                        setForm({ ...form, city: e.target.value });
                        if (errors.city) setErrors({ ...errors, city: undefined });
                      }}
                      placeholder="Contoh: Surabaya"
                      className="w-full px-4 py-3 text-sm bg-[#111C18] text-white placeholder:text-[#788D83] border border-white/20 focus:border-[#8AD0B1] focus:outline-none rounded-lg transition-colors"
                    />
                    {errors.city && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FBBF24]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.city}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pledge-interest"
                    className="block text-xs font-semibold text-[#E4ECE7] mb-1.5"
                  >
                    Fokus Utama Anda Saat Ini
                  </label>
                  <select
                    id="pledge-interest"
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full px-4 py-3 text-sm bg-[#111C18] text-white border border-white/20 focus:border-[#8AD0B1] focus:outline-none rounded-lg transition-colors"
                  >
                    <option value="Panduan Audit Hemat Listrik">
                      Panduan Audit Hemat Listrik Rumah Tangga
                    </option>
                    <option value="Upgrade Lampu LED & Smart Home">
                      Upgrade Lampu LED &amp; Perangkat Smart Home
                    </option>
                    <option value="Estimasi Instalasi PLTS Atap">
                      Estimasi Instalasi Panel Surya (PLTS Atap)
                    </option>
                    <option value="Program Edukasi Komunitas / Sekolah">
                      Program Edukasi Energi untuk Komunitas / Sekolah
                    </option>
                  </select>
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.agreedPledge}
                      onChange={(e) => {
                        setForm({ ...form, agreedPledge: e.target.checked });
                        if (errors.agreedPledge) {
                          setErrors({ ...errors, agreedPledge: undefined });
                        }
                      }}
                      className="mt-1 w-4 h-4 accent-[#0F6B4A] rounded cursor-pointer"
                    />
                    <span className="text-xs leading-relaxed text-[#C5D3CC]">
                      Saya berkomitmen menerapkan langkah penghematan listrik harian dan mendukung
                      percepatan adopsi energi bersih di lingkungan rumah.
                    </span>
                  </label>
                  {errors.agreedPledge && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FBBF24]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.agreedPledge}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-semibold text-[#111C18] bg-[#7CE0B6] hover:bg-[#95E8C5] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer"
                >
                  Kirim Komitmen &amp; Minta Panduan
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
