'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '../../components/BottomNav';

export default function HomePage() {
  const router = useRouter();
  const [username, setUsername] = useState('Siswa');

  useEffect(() => {
    const savedUser = localStorage.getItem('ida_tutor_user');
    if (savedUser) {
      setUsername(savedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('ida_tutor_user');
    router.push('/');
  };

  return (
    <div className="min-h-screen flex justify-center bg-indigo-50">
      <div className="w-full max-w-md bg-indigo-50/50 min-h-screen shadow-xl flex flex-col justify-between relative pb-24">
        {/* Top Navbar */}
        <header className="bg-white/95 backdrop-blur-md sticky top-0 z-20 px-5 py-3.5 border-b border-indigo-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center text-base shadow-sm">
              🎓
            </div>
            <div>
              <span className="font-extrabold text-slate-800 text-sm block leading-none">
                Ida Tutor
              </span>
              <span className="text-[11px] text-indigo-600 font-medium">Smart Learning</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-200/80 px-2.5 py-1.5 rounded-full">
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center">
                {username.charAt(0).toUpperCase()}
              </span>
              <span className="text-xs font-bold text-slate-700">{username}</span>
            </div>
            <button
              onClick={handleLogout}
              className="text-[11px] font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 px-2.5 py-1.5 rounded-full transition"
            >
              Keluar
            </button>
          </div>
        </header>

        {/* Konten Utama */}
        <main className="px-5 pt-5 space-y-5">
          {/* Kartu Sapaan */}
          <section className="bg-white rounded-2xl p-5 border border-indigo-100 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                  Beranda Belajar
                </span>
                <h1 className="text-xl font-extrabold text-slate-800 mt-0.5">
                  Halo, {username} 👋
                </h1>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Siap mengasah kemampuanmu hari ini? Pilih menu di bawah untuk mulai belajar.
                </p>
              </div>
              <div className="bg-indigo-50 border border-indigo-100 px-3 py-2 rounded-xl text-center shrink-0">
                <span className="text-[10px] font-bold text-indigo-600 block uppercase">Poin</span>
                <span className="text-base font-extrabold text-slate-800">0 Pts</span>
              </div>
            </div>
          </section>

          {/* Slot Video Panduan */}
          <section className="bg-white rounded-2xl p-4 border border-indigo-100 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <span>📺</span> Cara Menggunakan Ida Tutor
              </h2>
              <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                Panduan
              </span>
            </div>
            <div className="rounded-xl bg-slate-50 border-2 border-dashed border-indigo-200 aspect-video flex flex-col items-center justify-center p-4 text-center">
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mb-2">
                ▶
              </div>
              <p className="text-xs font-bold text-slate-700">Slot Video Panduan Penggunaan</p>
              <p className="text-[11px] text-slate-400 mt-0.5">(Video tutorial akan ditampilkan di sini)</p>
            </div>
          </section>

          {/* Menu Utama */}
          <section className="space-y-2.5">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
              Menu Utama
            </h2>

            <Link
              href="/materi"
              className="w-full bg-white hover:bg-indigo-50/60 border border-indigo-100 rounded-2xl p-3.5 flex items-center justify-between shadow-sm transition text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-lg">
                  📘
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Materi</h3>
                  <p className="text-xs text-slate-400">Ringkasan konsep &amp; video pembahasan</p>
                </div>
              </div>
              <span className="text-slate-400 text-sm font-bold">›</span>
            </Link>

            <Link
              href="/bank"
              className="w-full bg-white hover:bg-indigo-50/60 border border-indigo-100 rounded-2xl p-3.5 flex items-center justify-between shadow-sm transition text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-lg">
                  🎯
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Bank Soal</h3>
                  <p className="text-xs text-slate-400">Latihan soal terstruktur per tingkatan</p>
                </div>
              </div>
              <span className="text-slate-400 text-sm font-bold">›</span>
            </Link>

            <Link
              href="/minigames"
              className="w-full bg-white hover:bg-indigo-50/60 border border-indigo-100 rounded-2xl p-3.5 flex items-center justify-between shadow-sm transition text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-lg shadow-sm">
                  🎮
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Mini Games</h3>
                  <p className="text-xs text-slate-400">Permainan edukasi interaktif berpoin</p>
                </div>
              </div>
              <span className="text-indigo-600 text-sm font-bold">›</span>
            </Link>

            <Link
              href="/tentang"
              className="w-full bg-white hover:bg-indigo-50/60 border border-indigo-100 rounded-2xl p-3.5 flex items-center justify-between shadow-sm transition text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-lg">
                  ℹ️
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Tentang</h3>
                  <p className="text-xs text-slate-400">Informasi platform &amp; pengembang</p>
                </div>
              </div>
              <span className="text-slate-400 text-sm font-bold">›</span>
            </Link>
          </section>

          {/* Progress & Tangga Rank */}
          <section className="bg-white rounded-2xl p-4 border border-indigo-100 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <span>🏅</span> Progress &amp; Tangga Rank
              </h2>
              <span className="text-[11px] font-bold bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-md">
                LEVEL 1
              </span>
            </div>
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 mb-3">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-bold text-slate-700">Status Saat Ini: Warrior</span>
                <span className="text-xs font-bold text-indigo-700">0 poin</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="bg-indigo-600 h-full rounded-full" style={{ width: '4%' }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 font-bold text-indigo-900">
                ⚔️ Warrior (0 Pts)
              </div>
              <div className="p-2.5 rounded-xl border border-slate-100 text-slate-500">
                🛡️ Elite (75 Pts)
              </div>
              <div className="p-2.5 rounded-xl border border-slate-100 text-slate-500">
                ⭐ Master (200 Pts)
              </div>
              <div className="p-2.5 rounded-xl border border-slate-100 text-slate-500">
                🏆 Grandmaster
              </div>
              <div className="p-2.5 rounded-xl border border-slate-100 text-slate-500">
                💎 Epic
              </div>
              <div className="p-2.5 rounded-xl border border-slate-100 text-slate-500">
                👑 Legend
              </div>
            </div>
          </section>

          {/* Leaderboard */}
          <section className="bg-white rounded-2xl p-4 border border-indigo-100 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <span>🏆</span> Leaderboard
              </h2>
              <span className="text-[11px] text-indigo-600 font-medium">Real-time</span>
            </div>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-5 text-center">
              <p className="text-xs font-semibold text-slate-500">Belum ada data peringkat</p>
              <p className="text-[11px] text-slate-400 mt-1">Peringkat siswa akan tampil setelah kuis dimulai</p>
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center pt-1 pb-4">
            <p className="text-[11px] text-slate-500">
              © 2026 <strong>Ida Tutor</strong> · Dirancang oleh <strong>Nurnaini Hidayati</strong>
            </p>
          </footer>
        </main>

        <BottomNav />
      </div>
    </div>
  );
}