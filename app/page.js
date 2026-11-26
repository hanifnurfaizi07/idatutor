'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState('masuk');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAuth = (e) => {
    e.preventDefault();
    const cleanUser = username.trim();
    const cleanPass = password.trim();

    if (cleanUser.length < 4 || cleanUser.length > 8) {
      setErrorMsg('Username harus terdiri dari 4 sampai 8 karakter.');
      return;
    }

    if (cleanPass.length < 4 || cleanPass.length > 8) {
      setErrorMsg('Password harus terdiri dari 4 sampai 8 karakter.');
      return;
    }

    setErrorMsg('');
    // Simpan sementara nama user agar tampil di halaman Home
    localStorage.setItem('ida_tutor_user', cleanUser);
    // Pindah ke halaman Home (app/home/page.js)
    router.push('/home');
  };

  return (
    <div className="min-h-screen flex justify-center bg-indigo-50">
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl flex flex-col justify-between">
        <div>
          {/* Header Gradasi Indigo-Ungu */}
          <div
            className="text-white px-6 pt-8 pb-10 rounded-b-3xl shadow-md relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 48%, #5b21b6 100%)',
            }}
          >
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-purple-400/20 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-28 h-28 bg-indigo-400/20 rounded-full blur-xl" />

            {/* Logo & Identitas */}
            <div className="flex items-center justify-between mb-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center text-xl">
                  🎓
                </div>
                <div>
                  <span className="text-base font-extrabold tracking-tight block leading-none">
                    Ida Tutor
                  </span>
                  <span className="text-[11px] text-indigo-200 font-medium">
                    Smart Learning Platform
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-semibold bg-white/15 px-3 py-1 rounded-full border border-white/20 text-indigo-100">
                🏆 Top Rank
              </span>
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-100 text-[11px] font-bold tracking-wider uppercase mb-4 relative z-10">
              <span>✦</span>
              <span>KUIS ADAPTIF &amp; LEADERBOARD</span>
            </div>

            {/* Judul Utama */}
            <h1 className="text-3xl font-extrabold leading-tight mb-3 relative z-10">
              Belajar Interaktif <br />
              <span className="text-indigo-200">Raih Peringkat Terbaik</span>
            </h1>

            <p className="text-sm text-indigo-100/90 leading-relaxed relative z-10">
              Platform latihan soal adaptif dengan sistem peringkat real-time untuk menguji dan meningkatkan pemahaman materi.
            </p>
          </div>

          {/* Form Masuk / Daftar */}
          <div className="px-6 pt-7 pb-6">
            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              Selamat Datang <span>👋</span>
            </h2>
            <p className="text-sm text-slate-500 mt-1 mb-6">
              Masuk atau buat akun baru untuk mulai belajar
            </p>

            {/* Tab Switch */}
            <div className="grid grid-cols-2 bg-indigo-50/90 p-1.5 rounded-xl mb-6 border border-indigo-100">
              <button
                type="button"
                onClick={() => {
                  setMode('masuk');
                  setErrorMsg('');
                }}
                className={`py-2.5 text-sm rounded-lg transition-all duration-200 ${
                  mode === 'masuk'
                    ? 'font-bold bg-white text-indigo-950 shadow-sm'
                    : 'font-semibold text-slate-500 hover:text-indigo-900'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('daftar');
                  setErrorMsg('');
                }}
                className={`py-2.5 text-sm rounded-lg transition-all duration-200 ${
                  mode === 'daftar'
                    ? 'font-bold bg-white text-indigo-950 shadow-sm'
                    : 'font-semibold text-slate-500 hover:text-indigo-900'
                }`}
              >
                Daftar
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {/* Username */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                    USERNAME
                  </label>
                  <span className="text-[11px] text-indigo-600 font-medium">4–8 karakter</span>
                </div>
                <input
                  type="text"
                  required
                  minLength={4}
                  maxLength={8}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ketik usernamemu di sini..."
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                    PASSWORD
                  </label>
                  <span className="text-[11px] text-indigo-600 font-medium">4–8 karakter</span>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={4}
                    maxLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi..."
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 px-4 flex items-center text-slate-400 hover:text-indigo-600 transition"
                    title="Lihat / Sembunyikan Password"
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs text-red-600 font-medium bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                  {errorMsg}
                </p>
              )}

              {/* Tombol Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className={`w-full py-3.5 px-4 rounded-xl text-white font-bold text-sm shadow-lg transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.99] ${
                    mode === 'masuk'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-indigo-600/25'
                      : 'bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 hover:opacity-95 shadow-purple-950/25'
                  }`}
                >
                  <span>{mode === 'masuk' ? 'Masuk Sekarang' : 'Buat Akun & Mulai'}</span>
                  <span>→</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="px-6 pb-8 pt-4 text-center border-t border-slate-100 bg-slate-50/60">
          <p className="text-xs text-slate-700">
            <strong className="text-indigo-950">Ida Tutor</strong> — Media Pembelajaran Interaktif
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Data digunakan khusus untuk keperluan penelitian tesis.
          </p>
          <p className="text-[11px] text-slate-400 mt-3">
            © 2026 Ida Tutor · Dirancang oleh Nurnaini Hidayati
          </p>
        </footer>
      </div>
    </div>
  );
}