import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ImagePlus, Mail, MessageCircle, MessageSquare, Send, User } from 'lucide-react';
import { data } from '../data';
import { gallery } from '../portfolioData';
import { SOCIALS } from './Brand';
import TopoBackground from './TopoBackground';

const KEY = 'portfolio-comments';
const DUMMY = [
  ['Andi', 'Keren banget animasinya!'], ['Sari', 'Folder 3D-nya halus sekali.'], ['Budi', 'Desainnya rapi, sukses terus ya.'],
  ['Rina', 'Suka efek lensa di fotonya.'], ['Dimas', 'Mantap, ditunggu proyek berikutnya!'],
].map(([name, text], i) => ({ name, text, date: `${20 - i} Des 2026` }));
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const field = 'w-full rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100';
const button = 'flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-lg hover:shadow-blue-600/35 active:scale-[0.98]';

const Card = ({ children, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className={`rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/70 ${className}`}
  >
    {children}
  </motion.div>
);

const IconInput = ({ Icon, area, ...props }) => {
  const Tag = area ? 'textarea' : 'input';
  return (
    <label className="relative mb-3 block">
      <Icon size={16} className="absolute left-4 top-3.5 text-slate-400" />
      <Tag {...props} aria-label={props.placeholder} rows={area ? 3 : undefined} className={`${field} pl-11`} />
    </label>
  );
};

export default function ContactSection() {
  const [msg, setMsg] = useState({ name: '', email: '', text: '' });
  const [form, setForm] = useState({ name: '', text: '', avatar: '' });
  const [mine, setMine] = useState(load);
  const [toast, setToast] = useState('');
  const comments = [...mine, ...DUMMY];
  const notify = (t) => { setToast(t); setTimeout(() => setToast(''), 3000); };
  const bind = (state, set, k) => ({ value: state[k], onChange: (e) => set({ ...state, [k]: e.target.value }) });

  const send = async () => {
    if (!msg.name || !msg.email.includes('@') || !msg.text) return notify('Lengkapi nama, email, dan pesan');
    if (!data.formEndpoint) return notify('Mode demo: pesan belum terkirim ke mana pun');
    try {
      const r = await fetch(data.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(msg),
      });
      if (!r.ok) throw new Error();
      setMsg({ name: '', email: '', text: '' });
      notify('Pesan terkirim');
    } catch { notify('Gagal mengirim, coba lagi'); }
  };

  // Foto dibaca dengan FileReader lalu diperkecil agar muat di localStorage
  const pick = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return notify('Ukuran foto maksimal 5MB');
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = c.height = 96;
        const s = Math.min(img.width, img.height);
        c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 96, 96);
        setForm((f) => ({ ...f, avatar: c.toDataURL('image/jpeg', 0.85) }));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const post = () => {
    if (!form.name.trim() || !form.text.trim()) return notify('Isi nama dan komentar dulu');
    const next = [{ ...form, date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) }, ...mine];
    setMine(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* penyimpanan penuh atau diblokir */ }
    setForm({ name: '', text: '', avatar: '' });
    notify('Komentar terkirim');
  };

  return (
    <section id="contact" data-nav="contact" data-theme="light" className="relative bg-[#F8FAFC] px-4 pb-16 pt-28 text-slate-900">
      <TopoBackground light />
      <div className="relative mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 text-center text-4xl font-extrabold"
        >
          Hubungi Saya
        </motion.h2>
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Card>
              <h3 className="text-2xl font-extrabold text-[#2563EB]">Hubungi</h3>
              <p className="mb-4 mt-1 text-sm text-[#64748B]">Ada yang mau didiskusikan? Langsung kirim pesan aja ya!</p>
              <IconInput Icon={User} placeholder="Nama Anda" {...bind(msg, setMsg, 'name')} />
              <IconInput Icon={Mail} type="email" placeholder="Email Anda" {...bind(msg, setMsg, 'email')} />
              <IconInput Icon={MessageSquare} area placeholder="Pesan Anda" {...bind(msg, setMsg, 'text')} />
              <button onClick={send} className={button}><Send size={16} />Kirim Pesan</button>
            </Card>
            <Card className="lg:flex-1">
              <h3 className="mb-3 text-xl font-extrabold">Find Me</h3>
              {SOCIALS.map(({ key, name, bg, icon }) => {
                const isLinkedin = key === 'linkedin';
                return (
                  <a
                    key={key}
                    href={data.socials[key].url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-xl border-b border-slate-100 p-2 transition-all duration-200 hover:translate-x-1.5 hover:bg-slate-50"
                  >
                    <span
                      className="grid h-9 w-9 place-items-center rounded-lg text-white transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-110"
                      style={{ background: bg }}
                    >
                      {icon}
                    </span>
                    <span className="flex-1">
                      <b className="block text-sm">{isLinkedin ? "Let's Connect" : name}</b>
                      <span className="text-xs text-[#64748B]">{isLinkedin ? 'on LinkedIn' : data.socials[key].user}</span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-400 transition-all duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#2563EB]"
                    />
                  </a>
                );
              })}
              <div className="group mt-4 overflow-hidden rounded-xl">
                <img
                  src={data.candid || gallery[0]}
                  alt={data.fullName}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Card>
          </div>
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-8">
            <Card>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-extrabold">
                <MessageCircle className="text-[#2563EB]" />Tulis Komentar
              </h3>
              <label className="mb-3 block text-sm font-bold">
                Nama
                <input placeholder="Masukkan nama kamu" className={`${field} mt-1 font-normal`} {...bind(form, setForm, 'name')} />
              </label>
              <label className="mb-3 block text-sm font-bold">
                Komentar
                <textarea rows={4} placeholder="Tulis komentar kamu di sini..." className={`${field} mt-1 font-normal`} {...bind(form, setForm, 'text')} />
              </label>
              <p className="mb-1 text-sm font-bold">Foto Profil <span className="font-normal text-slate-400">(optional)</span></p>
              <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600 transition-colors hover:border-[#2563EB] hover:bg-blue-50/70 hover:text-[#2563EB]">
                {form.avatar ? <img src={form.avatar} alt="Pratinjau" className="h-10 w-10 rounded-full object-cover" /> : <ImagePlus size={16} />}
                Choose Profile Photo
                <input type="file" accept="image/*" onChange={pick} className="sr-only" />
              </label>
              <p className="mb-3 mt-1 text-center text-xs text-slate-400">Max file size: 5MB</p>
              <button onClick={post} className={button}><Send size={16} />Kirim Komentar</button>
            </Card>
            <Card className="flex flex-col lg:flex-1">
              <h3 className="mb-3 text-lg font-extrabold">Komentar <span className="text-[#2563EB]">({comments.length})</span></h3>
              <div className="relative lg:min-h-[200px] lg:flex-1">
                <ul className="max-h-[420px] overflow-y-auto pr-2 lg:absolute lg:inset-0 lg:max-h-none">
                  {comments.map((c, i) => (
                    <li key={`${comments.length - i}`} className="flex gap-3 rounded-xl border-b border-slate-100 p-3 transition hover:bg-slate-50">
                      {c.avatar ? <img src={c.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
                        : <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-100 text-sm font-bold text-[#2563EB]">{c.name[0].toUpperCase()}</span>}
                      <div className="min-w-0 flex-1">
                        <p className="flex justify-between gap-2 text-sm font-bold">{c.name}<span className="text-xs font-normal text-slate-400">{c.date}</span></p>
                        <p className="break-words text-sm text-[#64748B]">{c.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed inset-x-4 bottom-6 z-[70] mx-auto w-fit rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
