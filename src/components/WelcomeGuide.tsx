import { useState } from 'react';

const steps = [
  { icon: '🚀', title: 'Halo, Petualang!', text: 'Selamat datang di Readventure! Siap masuk ke dunia cerita dan menemukan kejutan?' },
  { icon: '📚', title: 'Pilih ceritamu', text: 'Tekan Jelajah untuk mencari buku. Buka buku dan jawab kuis untuk mengumpulkan XP dan koin.' },
  { icon: '🎁', title: 'Buka peti, ganti gaya', text: 'Gunakan koin di peti Beranda. Hadiah tersimpan di Profil → Studio Karakter dan bisa dipasang.' },
  { icon: '👨‍👩‍👧', title: 'Untuk orang tua', text: 'Pilih Perangkat Orang Tua untuk melihat dashboard dan mencoba pengaturan pendampingan. Data demo tersimpan di browser ini.' },
];
export function WelcomeGuide() {
  const [open, setOpen] = useState(() => { try { return localStorage.getItem('readventure-guide-v1') !== 'done'; } catch { return true; } });
  const [step, setStep] = useState(0);
  const close = () => { try { localStorage.setItem('readventure-guide-v1', 'done'); } catch {} setOpen(false); };
  return <>
    {!open && <button type="button" onClick={() => { setStep(0); setOpen(true); }} className="fixed z-40 bottom-20 right-3 rounded-full bg-violet-700 text-white shadow-lg px-3 py-2 text-sm font-bold" aria-label="Buka panduan">? Panduan</button>}
    {open && <div role="dialog" aria-modal="true" aria-labelledby="guide-title" className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 px-4">
      <div className="w-full max-w-sm rounded-[32px] bg-white p-6 text-center shadow-2xl">
        <div className="flex justify-between items-center text-sm font-bold text-violet-700"><span>Petunjuk {step+1}/{steps.length}</span><button type="button" onClick={close} className="rounded-full px-3 py-2">Lewati</button></div>
        <div className="mx-auto my-5 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 to-pink-200 text-6xl">{steps[step].icon}</div>
        <h2 id="guide-title" className="text-2xl font-extrabold text-slate-900">{steps[step].title}</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{steps[step].text}</p>
        <div className="mt-6 flex gap-3">{step > 0 && <button type="button" onClick={() => setStep(step-1)} className="flex-1 rounded-full border border-violet-300 px-4 py-3 font-bold text-violet-700">Kembali</button>}<button type="button" onClick={() => step === steps.length-1 ? close() : setStep(step+1)} className="flex-1 rounded-full bg-violet-700 px-4 py-3 font-bold text-white">{step === steps.length-1 ? 'Mulai petualangan!' : 'Lanjut'}</button></div>
      </div>
    </div>}
  </>;
}
