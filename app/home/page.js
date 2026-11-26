'use client';

import { useState } from 'react';

export default function IdaTutorApp() {
  // Status Autentikasi
  const [sudahMasuk, setSudahMasuk] = useState(false);
  const [mode, setMode] = useState('masuk');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [suksesDaftar, setSuksesDaftar] = useState(false);

  // Status Halaman Aktif & Modal AI Tutor
  const [halaman, setHalaman] = useState('HOME');
  const [chatOpen, setChatOpen] = useState(false);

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

    if (mode === 'daftar') {
      setSuksesDaftar(true);
      setMode('masuk');
      setPassword('');
      return;
    }

    setSuksesDaftar(false);
    setSudahMasuk(true);
    setHalaman('HOME');
  };

  const handleLogout = () => {
    setSudahMasuk(false);
    setPassword('');
    setSuksesDaftar(false);
    setHalaman('HOME');
  };

  // ==========================================
  // 1. HALAMAN MASUK / DAFTAR (RESPONSIF)
  // ==========================================
  if (!sudahMasuk) {
    return (
      <div className="min-h-screen bg-indigo-50/70 md:bg-white flex justify-center">
        <div className="w-full md:grid md:grid-cols-12 min-h-screen">
          
          {/* BAGIAN KIRI */}
          <div
            className="md:col-span-6 lg:col-span-5 text-white px-6 pt-8 pb-10 md:p-10 lg:p-12 rounded-b-3xl md:rounded-none shadow-md md:shadow-none flex flex-col justify-between relative overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, #1e1b4b 0%, #3730a3 50%, #5b21b6 100%)',
            }}
          >
            <div className="absolute -top-12 -right-12 w-44 h-44 bg-purple-400/20 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-36 h-36 bg-indigo-400/20 rounded-full blur-2xl" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6 md:mb-10">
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

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-100 text-[11px] font-bold tracking-wider uppercase mb-4">
                <span>✦</span>
                <span>KUIS ADAPTIF &amp; LEADERBOARD</span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight mb-3">
                Belajar Interaktif <br />
                <span className="text-indigo-200">Raih Peringkat Terbaik</span>
              </h1>

              <p className="text-sm text-indigo-100/90 leading-relaxed max-w-md">
                Platform latihan soal adaptif dengan sistem peringkat real-time untuk menguji dan meningkatkan pemahaman materi.
              </p>

              {/* Grid 2x2 Fitur (Khusus Desktop) */}
              <div className="hidden md:grid grid-cols-2 gap-3 mt-8">
                <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-4">
                  <span className="text-xl block mb-1.5">🎯</span>
                  <h3 className="text-xs font-extrabold text-white">Soal Bertingkat</h3>
                  <p className="text-[11px] text-indigo-200 mt-0.5 leading-snug">
                    Tingkat kesulitan menyesuaikan rank
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-4">
                  <span className="text-xl block mb-1.5">🏆</span>
                  <h3 className="text-xs font-extrabold text-white">Sistem Rank</h3>
                  <p className="text-[11px] text-indigo-200 mt-0.5 leading-snug">
                    Raih posisi puncak hingga Legend
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-4">
                  <span className="text-xl block mb-1.5">🤖</span>
                  <h3 className="text-xs font-extrabold text-white">AI Tutor</h3>
                  <p className="text-[11px] text-indigo-200 mt-0.5 leading-snug">
                    Bimbingan langkah demi langkah
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-4">
                  <span className="text-xl block mb-1.5">🎮</span>
                  <h3 className="text-xs font-extrabold text-white">Mini Games</h3>
                  <p className="text-[11px] text-indigo-200 mt-0.5 leading-snug">
                    Asah ketepatan sambil kumpul poin
                  </p>
                </div>
              </div>
            </div>

            <div className="hidden md:block relative z-10 pt-6 border-t border-white/15 text-[11px] text-indigo-200/80">
              © 2026 Ida Tutor · Dirancang oleh <strong className="text-white">Nurnaini Hidayati</strong>
            </div>
          </div>

          {/* BAGIAN KANAN (Form Masuk / Daftar) */}
          <div className="md:col-span-6 lg:col-span-7 bg-white flex flex-col justify-between px-6 pt-7 pb-6 md:px-12 lg:px-20 md:justify-center">
            <div className="w-full max-w-md mx-auto">
              <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                Selamat Datang <span>👋</span>
              </h2>
              <p className="text-sm text-slate-500 mt-1 mb-6">
                Masuk atau buat akun baru untuk mulai belajar
              </p>

              {suksesDaftar && (
                <div className="mb-5 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl flex items-start gap-2.5 text-xs">
                  <span className="text-base leading-none">✅</span>
                  <div>
                    <p className="font-bold">Registrasi berhasil!</p>
                    <p className="text-emerald-700 mt-0.5">Silakan masuk dengan akun barumu.</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 bg-indigo-50/90 p-1.5 rounded-xl mb-6 border border-indigo-100">
                <button
                  type="button"
                  onClick={() => {
                    setMode('masuk');
                    setErrorMsg('');
                  }}
                  className={`py-2.5 text-sm rounded-lg transition-all duration-150 active:scale-95 ${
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
                    setSuksesDaftar(false);
                  }}
                  className={`py-2.5 text-sm rounded-lg transition-all duration-150 active:scale-95 ${
                    mode === 'daftar'
                      ? 'font-bold bg-white text-indigo-950 shadow-sm'
                      : 'font-semibold text-slate-500 hover:text-indigo-900'
                  }`}
                >
                  Daftar
                </button>
              </div>

              <form onSubmit={handleAuth} className="space-y-4">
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
                      className="absolute inset-y-0 right-0 px-4 flex items-center text-slate-400 hover:text-indigo-600 active:scale-90 transition"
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

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl text-white font-bold text-sm shadow-lg shadow-indigo-600/25 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:-translate-y-0.5 active:scale-95 transition-all duration-150 flex items-center justify-center gap-2"
                  >
                    <span>{mode === 'masuk' ? 'Masuk Sekarang' : 'Buat Akun & Mulai'}</span>
                    <span>→</span>
                  </button>
                </div>
              </form>

              <footer className="mt-8 pt-4 text-center border-t border-slate-100">
                <p className="text-xs text-slate-700">
                  <strong className="text-indigo-950">Ida Tutor</strong> — Platform Belajar Interaktif
                </p>
                <p className="text-[11px] text-slate-400 mt-1 md:hidden">
                  © 2026 Ida Tutor · Dirancang oleh Nurnaini Hidayati
                </p>
              </footer>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ==========================================
  // 2. DASHBOARD UTAMA (DESKTOP 3 KOLOM + MOBILE APP)
  // ==========================================
  const sidebarMenus = [
    { id: 'HOME', label: 'Beranda', icon: '🏠' },
    { id: 'MATERI', label: 'Materi', icon: '📘' },
    { id: 'BANK', label: 'Bank Soal', icon: '🎯' },
    { id: 'MINIGAMES', label: 'Mini Games', icon: '🎮' },
    { id: 'RIWAYAT', label: 'Riwayat', icon: '🕒' },
    { id: 'PROFIL', label: 'Profil', icon: '👤' },
    { id: 'TENTANG', label: 'Tentang', icon: 'ℹ️' },
  ];

  return (
    <div className="min-h-screen bg-slate-100/80 flex justify-center">
      <div className="w-full max-w-md md:max-w-full bg-slate-50 min-h-screen shadow-xl md:shadow-none flex flex-col md:flex-row relative pb-24 md:pb-0">
        
        {/* =========================================
            KOLOM 1 (KIRI): SIDEBAR NAVIGASI DESKTOP
        ========================================= */}
        <aside className="hidden md:flex md:w-60 lg:w-64 bg-white border-r border-indigo-100 flex-col justify-between p-5 sticky top-0 h-screen shrink-0">
          <div>
            {/* Logo */}
            <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center text-xl shadow-sm">
                🎓
              </div>
              <div>
                <span className="font-extrabold text-slate-800 text-base block leading-none">
                  Ida Tutor
                </span>
                <span className="text-[11px] text-indigo-600 font-medium">Smart Learning</span>
              </div>
            </div>

            {/* Menu List */}
            <nav className="mt-5 space-y-1">
              {sidebarMenus.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setHalaman(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 active:scale-95 ${
                    halaman === item.id
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/80'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-700'
                  }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            {/* Tombol Push Rank & Keluar */}
            <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
              <button
                onClick={() => setHalaman('RANK')}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:scale-95 text-white font-extrabold text-xs shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition"
              >
                <span>🏆</span>
                <span>Push Rank</span>
              </button>

              <button
                onClick={handleLogout}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-red-600 bg-slate-50 hover:bg-red-50 border border-slate-200/80 active:scale-95 transition flex items-center justify-center gap-1.5"
              >
                <span>↩</span>
                <span>Keluar</span>
              </button>
            </div>
          </div>

          {/* Kartu Motivasi Bawah Sidebar */}
          <div
            className="rounded-2xl p-4 text-white text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, #1e1b4b 0%, #3730a3 55%, #5b21b6 100%)',
            }}
          >
            <span className="text-xl block mb-1">🌟</span>
            <p className="text-xs font-extrabold">Semangat, {username}!</p>
            <p className="text-[11px] text-indigo-100/90 mt-1 leading-relaxed">
              Setiap soal yang kamu kerjakan membawamu lebih dekat ke rank Legend.
            </p>
          </div>
        </aside>

        {/* =========================================
            KOLOM 2 (TENGAH): KONTEN UTAMA
        ========================================= */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* Header Atas Mobile */}
          <header className="md:hidden bg-white/95 backdrop-blur-md sticky top-0 z-20 px-5 py-3.5 border-b border-indigo-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {halaman !== 'HOME' ? (
                <button
                  onClick={() => setHalaman('HOME')}
                  className="text-indigo-700 font-bold text-xs bg-indigo-50 hover:bg-indigo-100 active:scale-95 px-3 py-1.5 rounded-xl transition flex items-center gap-1"
                >
                  <span>←</span> Home
                </button>
              ) : (
                <>
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center text-base shadow-sm">
                    🎓
                  </div>
                  <div>
                    <span className="font-extrabold text-slate-800 text-sm block leading-none">
                      Ida Tutor
                    </span>
                    <span className="text-[11px] text-indigo-600 font-medium">Smart Learning Platform</span>
                  </div>
                </>
              )}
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
                className="text-[11px] font-bold text-red-600 bg-red-50 hover:bg-red-100 active:scale-95 border border-red-200 px-2.5 py-1.5 rounded-full transition"
              >
                Keluar
              </button>
            </div>
          </header>

          {/* Isi Halaman */}
          <main className="px-5 md:px-7 pt-5 md:pt-7 pb-8 space-y-5 flex-1">
            
            {/* --- HALAMAN: HOME --- */}
            {halaman === 'HOME' && (
              <>
                {/* Baris Sapaan Atas */}
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-slate-500 font-medium block">Halo,</span>
                    <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                      {username} <span>👋</span>
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Raih rank Legend dengan menguasai setiap materi!
                    </p>
                  </div>

                  {/* Pill User Desktop */}
                  <div className="hidden md:flex items-center gap-2 bg-white border border-indigo-100 px-3.5 py-2 rounded-full shadow-2xs">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                      {username.charAt(0).toUpperCase()}
                    </span>
                    <span className="text-xs font-bold text-slate-700">{username}</span>
                  </div>
                </div>

                {/* 1. SLOT VIDEO PANDUAN DI ATAS */}
                <section className="bg-white rounded-3xl border border-indigo-100 shadow-sm overflow-hidden">
                  <div className="bg-indigo-50/70 px-5 py-3.5 border-b border-indigo-100 flex items-center justify-between">
                    <h2 className="text-sm font-extrabold text-indigo-950 flex items-center gap-2">
                      <span>📺</span> Cara Menggunakan Ida Tutor
                    </h2>
                    <span className="text-[10px] font-bold text-indigo-600 bg-white px-2.5 py-0.5 rounded-full border border-indigo-100">
                      Panduan
                    </span>
                  </div>
                  <div className="p-4 md:p-5">
                    <p className="text-xs text-slate-500 text-center mb-3">
                      Tonton video tutorial singkat mengenai fitur dan cara belajar di Ida Tutor.
                    </p>
                    <div className="rounded-2xl bg-slate-50 border-2 border-dashed border-indigo-200 aspect-video flex flex-col items-center justify-center p-4 text-center">
                      <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-lg mb-2">
                        ▶
                      </div>
                      <p className="text-xs font-extrabold text-slate-700">Slot Video Panduan Penggunaan</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">(Video tutorial akan ditampilkan di sini)</p>
                    </div>
                  </div>
                </section>

                {/* 2. MENU UTAMA MODEL GRID 2x2 (MOBILE) / 4 KOLOM (DESKTOP) */}
                <section className="space-y-2.5">
                  <h2 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider px-1">
                    Menu Utama
                  </h2>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    <button
                      onClick={() => setHalaman('MATERI')}
                      className="bg-white hover:border-indigo-300 hover:-translate-y-0.5 active:scale-95 border border-indigo-100 rounded-2xl p-4 text-left shadow-sm transition-all duration-150 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-indigo-100 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center text-xl mb-2.5 transition-colors">
                        📘
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-800">Materi</h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">Belajar sekarang</p>
                    </button>

                    <button
                      onClick={() => setHalaman('BANK')}
                      className="bg-white hover:border-purple-300 hover:-translate-y-0.5 active:scale-95 border border-indigo-100 rounded-2xl p-4 text-left shadow-sm transition-all duration-150 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-purple-100 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center text-xl mb-2.5 transition-colors">
                        🎯
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-800">Bank Soal</h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">Latihan soal</p>
                    </button>

                    <button
                      onClick={() => setHalaman('MINIGAMES')}
                      className="bg-white hover:border-indigo-300 hover:-translate-y-0.5 active:scale-95 border border-indigo-100 rounded-2xl p-4 text-left shadow-sm transition-all duration-150 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-xl mb-2.5 shadow-xs group-hover:scale-105 transition-transform">
                        🎮
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-800">Mini Games</h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">Game edukasi</p>
                    </button>

                    <button
                      onClick={() => setHalaman('TENTANG')}
                      className="bg-white hover:border-slate-300 hover:-translate-y-0.5 active:scale-95 border border-indigo-100 rounded-2xl p-4 text-left shadow-sm transition-all duration-150 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-slate-800 group-hover:text-white flex items-center justify-center text-xl mb-2.5 transition-colors">
                        ℹ️
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-800">Tentang</h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">Kenali Ida Tutor</p>
                    </button>
                  </div>
                </section>

                {/* 3. TANGGA RANK & LEADERBOARD (KOSONG HINGGA KUIS SELESAI) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Tangga Rank */}
                  <section className="bg-white rounded-3xl p-5 border border-indigo-100 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
                        <span>🏅</span> Tangga Rank
                      </h2>
                      <span className="text-[11px] font-extrabold bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full">
                        LEVEL 1
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      {[
                        { icon: '⚔️', nama: 'Warrior', syarat: 'Min. 0 poin', aktif: true },
                        { icon: '🛡️', nama: 'Elite', syarat: 'Min. 75 poin', aktif: false },
                        { icon: '⭐', nama: 'Master', syarat: 'Min. 200 poin', aktif: false },
                        { icon: '🏆', nama: 'Grandmaster', syarat: 'Min. 375 poin', aktif: false },
                        { icon: '💎', nama: 'Epic', syarat: 'Min. 600 poin', aktif: false },
                        { icon: '👑', nama: 'Legend', syarat: 'Min. 900 poin', aktif: false },
                      ].map((r, idx) => (
                        <div
                          key={idx}
                          className={`px-3.5 py-2.5 rounded-2xl flex items-center justify-between border ${
                            r.aktif
                              ? 'bg-indigo-50/90 border-indigo-300 text-indigo-950 font-extrabold'
                              : 'bg-slate-50/60 border-slate-100 text-slate-500'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-base">{r.icon}</span>
                            <div>
                              <span className="block leading-tight">{r.nama}</span>
                              <span className="text-[10px] font-normal text-slate-400">{r.syarat}</span>
                            </div>
                          </div>
                          {r.aktif && <span className="text-indigo-600 font-bold">✓</span>}
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Leaderboard Kosong (Terisi otomatis setelah menjawab soal) */}
                  <section className="bg-white rounded-3xl p-5 border border-indigo-100 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h2 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
                          <span>🏆</span> Leaderboard
                        </h2>
                        <span className="text-[11px] text-indigo-600 font-semibold">Real-time</span>
                      </div>

                      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center my-2 flex flex-col items-center justify-center min-h-[240px]">
                        <span className="text-3xl mb-2">📊</span>
                        <p className="text-xs font-extrabold text-slate-600">Belum ada peringkat</p>
                        <p className="text-[11px] text-slate-400 mt-1 max-w-[220px] leading-relaxed">
                          Peringkat akan muncul otomatis setelah siswa selesai menjawab soal.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Footer */}
                <footer className="text-center pt-2 pb-4">
                  <p className="text-[11px] text-slate-400">
                    © 2026 <strong className="text-slate-600">Ida Tutor</strong> · Dirancang oleh <strong className="text-slate-600">Nurnaini Hidayati</strong>
                  </p>
                </footer>
              </>
            )}

            {/* --- HALAMAN: MATERI --- */}
            {halaman === 'MATERI' && (
              <section className="space-y-3.5">
                <div className="bg-white rounded-3xl p-5 border border-indigo-100 shadow-sm">
                  <h1 className="text-lg font-extrabold text-slate-800">📘 Materi Belajar</h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Daftar bab dan ringkasan materi pembelajaran.
                  </p>
                </div>
                {['Bab 1 — Konsep Dasar', 'Bab 2 — Penerapan & Analisis', 'Bab 3 — Studi Kasus Lanjutan'].map((bab, i) => (
                  <div
                    key={i}
                    className="bg-white hover:border-indigo-300 active:scale-[0.99] rounded-2xl p-4 border border-indigo-100 shadow-sm flex items-center justify-between transition-all duration-150"
                  >
                    <div>
                      <span className="text-[10px] font-extrabold text-indigo-600 uppercase">Modul {i + 1}</span>
                      <h2 className="text-sm font-bold text-slate-800 mt-0.5">{bab}</h2>
                      <p className="text-[11px] text-slate-400 mt-0.5">Konten materi menyusul</p>
                    </div>
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-xl">
                      Slot
                    </span>
                  </div>
                ))}
              </section>
            )}

            {/* --- HALAMAN: BANK SOAL --- */}
            {halaman === 'BANK' && (
              <section className="space-y-3.5">
                <div className="bg-white rounded-3xl p-5 border border-indigo-100 shadow-sm">
                  <h1 className="text-lg font-extrabold text-slate-800">🎯 Bank Soal</h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Latihan soal terstruktur yang terbuka sesuai tingkatan Rank kamu.
                  </p>
                </div>
                {[
                  { judul: 'Paket Latihan Dasar', syarat: 'Terbuka untuk semua Rank', status: 'Siap Diisi' },
                  { judul: 'Paket Latihan Menengah', syarat: 'Minimal Rank Elite', status: 'Terkunci' },
                  { judul: 'Paket Tantangan Akhir', syarat: 'Minimal Rank Master', status: 'Terkunci' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white hover:border-indigo-300 active:scale-[0.99] rounded-2xl p-4 border border-indigo-100 shadow-sm flex items-center justify-between transition-all duration-150"
                  >
                    <div>
                      <h2 className="text-sm font-bold text-slate-800">{item.judul}</h2>
                      <p className="text-[11px] text-slate-400 mt-0.5">{item.syarat}</p>
                    </div>
                    <span className="text-[11px] font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                      {item.status}
                    </span>
                  </div>
                ))}
              </section>
            )}

            {/* --- HALAMAN: PUSH RANK KUIS --- */}
            {halaman === 'RANK' && (
              <section className="space-y-4">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-3xl p-5 md:p-6 shadow-md">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-100">🏆 Mode Kompetitif</span>
                  <h1 className="text-xl font-extrabold mt-1">Push Rank Kuis</h1>
                  <p className="text-xs text-indigo-100 mt-1.5 leading-relaxed">
                    Jawab soal dengan tepat, manfaatkan Hint bila perlu, dan kumpulkan poin untuk naik peringkat.
                  </p>
                </div>
                <div className="bg-white rounded-3xl p-6 md:p-10 border-2 border-dashed border-indigo-200 text-center space-y-2">
                  <span className="text-3xl block">📝</span>
                  <h2 className="text-sm font-extrabold text-slate-800">Area Sesi Kuis (Kerangka Kosong)</h2>
                  <p className="text-xs text-slate-400">
                    Soal kuis, pilihan jawaban, tombol Hint 1 &amp; Hint 2, serta perhitungan skor akan ditampilkan di sini.
                  </p>
                </div>
              </section>
            )}

            {/* --- HALAMAN: MINI GAMES --- */}
            {halaman === 'MINIGAMES' && (
              <section className="space-y-4">
                <div className="bg-white rounded-3xl p-5 border border-indigo-100 shadow-sm">
                  <h1 className="text-lg font-extrabold text-slate-800">🎮 Mini Games</h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Permainan edukasi interaktif untuk melatih ketepatan berpikir.
                  </p>
                </div>
                <div className="bg-white rounded-3xl p-6 md:p-10 border-2 border-dashed border-indigo-200 text-center space-y-2">
                  <span className="text-3xl block">🕹️</span>
                  <h2 className="text-sm font-extrabold text-slate-800">Arena Mini Game (Kerangka Kosong)</h2>
                  <p className="text-xs text-slate-400">
                    Konten permainan akan diisi setelah bank soal tersedia.
                  </p>
                </div>
              </section>
            )}

            {/* --- HALAMAN: RIWAYAT --- */}
            {halaman === 'RIWAYAT' && (
              <section className="bg-white rounded-3xl p-6 border border-indigo-100 shadow-sm text-center space-y-2">
                <span className="text-3xl block">🕒</span>
                <h1 className="text-base font-extrabold text-slate-800">Riwayat Pengerjaan</h1>
                <p className="text-xs text-slate-400">
                  Belum ada riwayat sesi kuis. Kerjakan soal di menu Push Rank untuk melihat catatan nilaimu.
                </p>
              </section>
            )}

           {/* --- HALAMAN: TENTANG --- */}
            {halaman === 'TENTANG' && (
              <section className="bg-white rounded-3xl p-5 md:p-6 border border-indigo-100 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center text-xl">
                    🎓
                  </div>
                  <div>
                    <h1 className="text-base font-extrabold text-slate-800">Ida Tutor</h1>
                    <p className="text-xs text-indigo-600 font-semibold">Smart Learning Platform</p>
                  </div>
                </div>

                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  Ida Tutor adalah platform belajar interaktif berbasis web yang menggabungkan modul materi, latihan soal bertingkat, papan peringkat, permainan edukasi, serta asisten AI Tutor untuk membantu siswa belajar secara mandiri.
                </p>

                {/* Kontak Pengembang & Direct WhatsApp */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-3">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Pengembang &amp; Pembimbing Materi
                    </span>
                    <p className="text-sm font-extrabold text-slate-800 mt-0.5">
                      Nurnaini Hidayati
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Ada pertanyaan seputar materi, kendala akun, atau masukan platform? Hubungi langsung via WhatsApp:
                    </p>
                  </div>

                  <a
                    href="https://wa.me/6287870597673?text=Halo%20Bu%20Nurnaini%2C%20saya%20ingin%20bertanya%20mengenai%20platform%20belajar%20Ida%20Tutor."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all duration-150"
                  >
                    <span>💬</span>
                    <span>Hubungi via WhatsApp</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 text-center">
                  © 2026 Ida Tutor · Dirancang oleh <strong className="text-slate-600">Nurnaini Hidayati</strong>
                </div>
              </section>
            )}

           {/* --- HALAMAN: PROFIL --- */}
            {halaman === 'PROFIL' && (
              <section className="space-y-5">
                {/* Kartu Utama: Identitas Kiri + Statistik 2x2 Kanan */}
                <div className="bg-white rounded-3xl p-5 md:p-6 border border-indigo-100 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  {/* Sisi Kiri: Avatar, Nama, Rank & Progress */}
                  <div
                    className="lg:col-span-7 rounded-2xl p-5 text-white relative overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 55%, #5b21b6 100%)',
                    }}
                  >
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/25 text-white flex items-center justify-center text-2xl font-extrabold shrink-0 shadow-sm">
                        {username.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-200 block">
                          Kartu Pelajar Digital
                        </span>
                        <h1 className="text-xl font-extrabold mt-0.5">{username}</h1>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                          <span className="text-[11px] font-bold bg-white/15 border border-white/20 px-2.5 py-0.5 rounded-full">
                            ⚔️ Warrior
                          </span>
                          <span className="text-[11px] font-extrabold bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full">
                            0 Pts
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Menuju Rank Berikutnya */}
                    <div className="mt-5 pt-4 border-t border-white/15 relative z-10">
                      <div className="flex justify-between text-[11px] font-semibold text-indigo-100 mb-1.5">
                        <span>Progress menuju rank Elite</span>
                        <span>0% (0 / 75 Pts)</span>
                      </div>
                      <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
                        <div className="bg-amber-400 h-full rounded-full transition-all duration-300" style={{ width: '4%' }} />
                      </div>
                    </div>
                  </div>

                  {/* Sisi Kanan: 4 Statistik Grid 2x2 */}
                  <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-center">
                      <span className="text-xl font-extrabold text-slate-800 block">0</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5 block">
                        Total Dijawab
                      </span>
                    </div>

                    <div className="bg-emerald-50/70 rounded-2xl p-4 border border-emerald-100 text-center">
                      <span className="text-xl font-extrabold text-emerald-600 block">0</span>
                      <span className="text-[10px] font-bold text-emerald-700/80 uppercase tracking-wider mt-0.5 block">
                        Jawaban Benar
                      </span>
                    </div>

                    <div className="bg-rose-50/70 rounded-2xl p-4 border border-rose-100 text-center">
                      <span className="text-xl font-extrabold text-rose-600 block">0</span>
                      <span className="text-[10px] font-bold text-rose-700/80 uppercase tracking-wider mt-0.5 block">
                        Percobaan Keliru
                      </span>
                    </div>

                    <div className="bg-indigo-50/70 rounded-2xl p-4 border border-indigo-100 text-center">
                      <span className="text-xl font-extrabold text-indigo-600 block">0%</span>
                      <span className="text-[10px] font-bold text-indigo-700/80 uppercase tracking-wider mt-0.5 block">
                        Tingkat Akurasi
                      </span>
                    </div>
                  </div>
                </div>

                {/* Baris Bawah: Lencana Pencapaian & Riwayat Terakhir */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Lencana Pencapaian */}
                  <div className="bg-white rounded-3xl p-5 border border-indigo-100 shadow-sm">
                    <div className="flex items-center justify-between mb-3.5">
                      <h2 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
                        <span>🎖️</span> Lencana Pencapaian
                      </h2>
                      <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                        1 / 4 Terbuka
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="p-3 rounded-2xl bg-indigo-50/80 border border-indigo-200 flex items-center gap-2.5">
                        <span className="text-xl">🌟</span>
                        <div>
                          <p className="font-extrabold text-indigo-950 leading-tight">Akun Aktif</p>
                          <p className="text-[10px] text-indigo-600">Bergabung di Ida Tutor</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-2.5 opacity-60">
                        <span className="text-xl">🔥</span>
                        <div>
                          <p className="font-bold text-slate-700 leading-tight">Kuis Pertama</p>
                          <p className="text-[10px] text-slate-400">Selesaikan 1 sesi kuis</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-2.5 opacity-60">
                        <span className="text-xl">🛡️</span>
                        <div>
                          <p className="font-bold text-slate-700 leading-tight">Naik Elite</p>
                          <p className="text-[10px] text-slate-400">Kumpulkan 75 poin</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-2.5 opacity-60">
                        <span className="text-xl">👑</span>
                        <div>
                          <p className="font-bold text-slate-700 leading-tight">Sang Legend</p>
                          <p className="text-[10px] text-slate-400">Capai peringkat puncak</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Riwayat Terakhir (Kosong hingga mengerjakan soal) */}
                  <div className="bg-white rounded-3xl p-5 border border-indigo-100 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <h2 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
                          <span>⚡</span> Riwayat Terakhir
                        </h2>
                        <button
                          onClick={() => setHalaman('RIWAYAT')}
                          className="text-[11px] font-bold text-indigo-600 hover:underline"
                        >
                          Lihat Semua →
                        </button>
                      </div>

                      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center flex flex-col items-center justify-center min-h-[148px]">
                        <p className="text-xs font-bold text-slate-500">Belum ada riwayat latihan</p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Yuk mulai kerjakan soal untuk mengumpulkan poin!
                        </p>
                        <button
                          onClick={() => setHalaman('RANK')}
                          className="mt-3 text-[11px] font-extrabold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 px-3.5 py-1.5 rounded-xl transition"
                        >
                          Mulai Push Rank
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </main>
        </div>

        {/* =========================================
            KOLOM 3 (KANAN): PANEL STATUS DESKTOP
        ========================================= */}
        <aside className="hidden xl:flex xl:w-72 bg-white border-l border-indigo-100 flex-col gap-4 p-5 sticky top-0 h-screen shrink-0">
          {/* Kartu Total Poin */}
          <div
            className="rounded-3xl p-5 text-white shadow-md relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 55%, #5b21b6 100%)',
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">
                  Total Poin
                </span>
                <p className="text-3xl font-extrabold mt-1">0</p>
                <span className="inline-flex items-center gap-1 mt-2 text-[11px] font-bold bg-white/15 border border-white/20 px-2.5 py-0.5 rounded-full">
                  ⚔️ Warrior
                </span>
              </div>
              <span className="text-3xl">🏆</span>
            </div>
          </div>

          {/* Aktivitas Terbaru */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
            <h3 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5 mb-2">
              <span>⚡</span> Aktivitas Terbaru
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Belum ada aktivitas. Yuk mulai jawab soal!
            </p>
          </div>

          {/* Tips Hari Ini */}
          <div className="bg-indigo-50/70 rounded-2xl p-4 border border-indigo-100">
            <h3 className="text-xs font-extrabold text-indigo-900 flex items-center gap-1.5 mb-1.5">
              <span>💡</span> Tips Hari Ini
            </h3>
            <p className="text-[11px] text-indigo-800/80 leading-relaxed">
              Belajar sedikit tapi konsisten setiap hari jauh lebih efektif daripada belajar banyak tapi jarang. 💪
            </p>
          </div>

          {/* Tombol Push Rank Sekarang */}
          <button
            onClick={() => setHalaman('RANK')}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:scale-95 text-white font-extrabold text-xs shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition"
          >
            <span>🏆</span>
            <span>Push Rank Sekarang</span>
          </button>
        </aside>

        {/* Tombol Floating AI Tutor */}
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-20 md:bottom-6 right-4 md:right-6 w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 hover:-translate-y-0.5 active:scale-90 text-white shadow-lg shadow-indigo-600/30 flex items-center justify-center text-xl z-30 transition-all duration-150"
          title="Tanya AI Tutor"
        >
          🤖
        </button>

        {/* Modal Chat AI Tutor */}
        {chatOpen && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-end sm:items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-indigo-100 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">🤖</span>
                  <div>
                    <h3 className="text-sm font-bold leading-none">AI Tutor Ida</h3>
                    <span className="text-[10px] text-indigo-100">Asisten Belajar Interaktif</span>
                  </div>
                </div>
                <button
                  onClick={() => setChatOpen(false)}
                  className="text-white/80 hover:text-white active:scale-90 text-sm font-bold px-2 py-1 transition"
                >
                  ✕
                </button>
              </div>
              <div className="p-5 text-center space-y-2 bg-slate-50">
                <p className="text-xs font-extrabold text-slate-700">Kerangka Chat AI Tutor</p>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Fitur tanya-jawab interaktif akan aktif setelah API AI dihubungkan. Bot akan membimbing langkah pengerjaan soal tanpa langsung membocorkan jawaban.
                </p>
              </div>
              <div className="p-3 bg-white border-t border-slate-100 flex gap-2">
                <input
                  type="text"
                  disabled
                  placeholder="Ketik pertanyaanmu di sini..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-100 text-xs text-slate-400 cursor-not-allowed"
                />
                <button
                  disabled
                  className="px-4 py-2.5 rounded-xl bg-indigo-300 text-white text-xs font-bold cursor-not-allowed"
                >
                  Kirim
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigasi Bawah (Khusus Mobile / HP) */}
        <nav className="md:hidden fixed bottom-0 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-indigo-100 px-3 py-2 flex items-center justify-around z-30">
          <button
            onClick={() => setHalaman('HOME')}
            className={`flex flex-col items-center gap-1 text-[10px] active:scale-90 transition-all duration-150 ${
              halaman === 'HOME' ? 'text-indigo-600 font-extrabold' : 'text-slate-400 hover:text-indigo-600 font-semibold'
            }`}
          >
            <span className="text-base">🏠</span>
            <span>HOME</span>
          </button>

          <button
            onClick={() => setHalaman('MATERI')}
            className={`flex flex-col items-center gap-1 text-[10px] active:scale-90 transition-all duration-150 ${
              halaman === 'MATERI' ? 'text-indigo-600 font-extrabold' : 'text-slate-400 hover:text-indigo-600 font-semibold'
            }`}
          >
            <span className="text-base">📖</span>
            <span>MATERI</span>
          </button>

          <button
            onClick={() => setHalaman('RANK')}
            className="-mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:-translate-y-0.5 active:scale-90 text-white px-4 py-2.5 rounded-2xl shadow-lg shadow-indigo-600/30 flex flex-col items-center justify-center transition-all duration-150"
          >
            <span className="text-[11px] font-extrabold tracking-wide">🏆 RANK</span>
          </button>

          <button
            onClick={() => setHalaman('BANK')}
            className={`flex flex-col items-center gap-1 text-[10px] active:scale-90 transition-all duration-150 ${
              halaman === 'BANK' ? 'text-indigo-600 font-extrabold' : 'text-slate-400 hover:text-indigo-600 font-semibold'
            }`}
          >
            <span className="text-base">📝</span>
            <span>BANK</span>
          </button>

          <button
            onClick={() => setHalaman('PROFIL')}
            className={`flex flex-col items-center gap-1 text-[10px] active:scale-90 transition-all duration-150 ${
              halaman === 'PROFIL' ? 'text-indigo-600 font-extrabold' : 'text-slate-400 hover:text-indigo-600 font-semibold'
            }`}
          >
            <span className="text-base">👤</span>
            <span>PROFIL</span>
          </button>
        </nav>

      </div>
    </div>
  );
}