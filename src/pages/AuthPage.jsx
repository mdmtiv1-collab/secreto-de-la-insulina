import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = useAppStore((state) => state.login);

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email || 'miembro@comunidadsecretodelainsulina.com', password);
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-zafiro px-4 py-8">
      {/* Background glowing particles */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-dourado-500/25 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-dourado-300/15 blur-3xl"
        animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="relative w-full max-w-sm rounded-3xl border border-dourado-600/25 bg-[#0B132B]/90 p-6 shadow-2xl backdrop-blur-xl">
        {/* Header Branding */}
        <div className="text-center">
          <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full bg-gradient-gold shadow-[0_0_20px_rgba(255,209,102,0.3)]">
            <Sparkles className="h-8 w-8 text-[#0B132B]" />
          </div>
          <h1 className="font-display text-xl font-bold tracking-tight text-creme-50">
            Comunidad Secreto de la Insulina
          </h1>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-dourado-300">
            Área Exclusiva de Miembros
          </p>
          <p className="mt-3 text-xs leading-relaxed text-creme/80">
            Ingresa para acceder a tu Desafío de 21 Días, rutinas diarias y contenidos exclusivos.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-dourado-300">Correo o Teléfono</label>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tucorreo@ejemplo.com"
              className="mt-1 w-full rounded-2xl border border-dourado-600/20 bg-[#1C2541] px-4 py-3 text-sm text-creme outline-none transition focus:border-dourado-500 focus:ring-1 focus:ring-dourado-500 placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-dourado-300">Contraseña de Acceso</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-2xl border border-dourado-600/20 bg-[#1C2541] px-4 py-3 text-sm text-creme outline-none transition focus:border-dourado-500 focus:ring-1 focus:ring-dourado-500 placeholder:text-slate-400"
            />
          </div>

          <button
            type="submit"
            className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-gold py-3.5 text-sm font-bold text-[#0B132B] shadow-lg transition active:scale-98 hover:brightness-105"
          >
            <span>Entrar al Área de Miembros</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </form>

        <div className="mt-6 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-dourado-300/80">
          <ShieldCheck className="h-3.5 w-3.5 text-dourado-400" />
          <span>Acceso seguro y protegido</span>
        </div>
      </div>
    </div>
  );
}
