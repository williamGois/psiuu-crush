"use client";

import { useEffect } from "react";
import {
  MessageCircle,
  Lock,
  ShieldCheck,
  Unlock,
  Play,
  Volume2,
  Users,
  MapPin,
  Ghost,
  Download,
  CheckCircle2,
  RefreshCw,
  Zap,
  XCircle
} from "lucide-react";
import Image from "next/image";

export default function Home() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

    return () => revealObserver.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header / Nav */}
      <nav className="fixed w-full z-50 top-0 left-0 py-5 px-6 glass-card border-x-0 border-t-0">
        <div className="max-w-6xl mx-auto flex justify-center md:justify-between items-center">
          {/* Logo Psiuu */}
          <div className="logo-container font-display font-black text-2xl tracking-tight gap-2 flex items-center">
            <div className="relative">
              <MessageCircle className="w-7 h-7 text-[#6F2CF4] fill-[#6F2CF4]/20" />
              <Lock className="w-3 h-3 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
            <span className="text-white">Psiuu</span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs font-medium text-gray-400">
            <ShieldCheck className="w-4 h-4 text-[#A33CFF]" />
            Ambiente Seguro e Criptografado
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-36 pb-12 px-6 min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(111,44,244,0.12)_0%,rgba(11,11,15,0)_70%)] rounded-full pointer-events-none opacity-50"></div>

        <div className="relative z-10 max-w-3xl mx-auto reveal active">
          {/* Notification Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#6F2CF4]/30 bg-[#0B0B0F]/80 mb-10 animate-float backdrop-blur-md shadow-lg shadow-purple-900/20">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6A00] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF6A00]"></span>
            </span>
            <span className="text-sm font-bold tracking-wide text-gray-200">1 pessoa marcou interesse em você</span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-black text-4xl md:text-6xl leading-tight mb-8">
            Alguém do seu ciclo <br />
            está <span className="text-gradient">esperando um sinal.</span>
          </h1>

          {/* Subheadline */}
          <p className="font-sans text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Você recebeu essa mensagem via <strong>Psiuu</strong>, o novo aplicativo que revela interesses ocultos entre pessoas que já se conhecem.
          </p>

          <div className="bg-white/5 border border-white/10 rounded-lg p-4 max-w-lg mx-auto mb-10 text-sm text-gray-300 text-left md:text-center">
            <span className="text-[#FF6A00] font-bold uppercase text-xs block mb-1">IMPORTANTE</span>
            A regra é absoluta: se você não tiver interesse, essa pessoa <strong>nunca saberá</strong> que você viu. O segredo morre aqui.
          </div>

          {/* Primary CTA */}
          <div className="flex flex-col gap-4 justify-center items-center w-full max-w-md mx-auto">
            <a href="#explain" className="btn-primary w-full inline-flex items-center justify-center px-8 py-5 rounded-xl font-bold text-white text-lg tracking-wide hover:scale-[1.02] transition-transform">
              DESCOBRIR QUEM É
              <Unlock className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      {/* VSL SECTION */}
      <section className="py-16 px-6 relative z-20 -mt-10 mb-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6 reveal">
            <p className="text-gray-400 text-sm font-medium tracking-wide uppercase">Entenda em 60 segundos</p>
            <h3 className="font-display font-bold text-2xl text-white">Como transformamos silêncio em conexão</h3>
          </div>

          {/* Video Container */}
          <div className="relative rounded-2xl overflow-hidden border border-[#6F2CF4]/30 shadow-[0_0_50px_rgba(111,44,244,0.15)] group reveal cursor-pointer bg-black">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#6F2CF4] via-[#A33CFF] to-[#FF6A00] opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-700"></div>

            <div className="relative aspect-video bg-black/80 backdrop-blur-sm flex items-center justify-center z-10">
              <div className="text-center group-hover:scale-105 transition-transform duration-500">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#FF6A00] to-[#FF8533] flex items-center justify-center mx-auto mb-4 pl-1 shadow-[0_0_30px_rgba(255,106,0,0.6)] animate-pulse">
                  <Play className="w-8 h-8 text-white fill-current" />
                </div>
                <p className="text-white font-bold text-lg drop-shadow-md">Assistir Vídeo Explicativo</p>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-2 opacity-70">
            <Volume2 className="w-3 h-3" /> Ligue o som para a experiência completa
          </p>
        </div>
      </section>

      {/* WHAT IS IT Section */}
      <section id="explain" className="py-20 px-6 bg-[#0E0E12] border-t border-white/5 relative scroll-mt-20">
        <div className="max-w-4xl mx-auto text-center mb-16 reveal">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-6">Afinal, o que é o Psiuu?</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Não somos um app de paquera com estranhos. <br />
            Somos a ferramenta para descobrir quem, <strong className="text-white">na sua vida real</strong>, também tem interesse em você.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 reveal">
          {/* Feature 1 */}
          <div className="glass-card p-8 rounded-2xl relative overflow-hidden group hover:border-[#6F2CF4]/40 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
              <Users className="w-24 h-24 text-[#6F2CF4]" />
            </div>
            <h3 className="font-bold text-xl text-white mb-3">Seu Ciclo Social</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              O Psiuu cruza seus contatos da agenda, faculdade ou trabalho de forma 100% anônima. É sobre quem você já conhece.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="glass-card p-8 rounded-2xl relative overflow-hidden group hover:border-[#A33CFF]/40 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
              <MapPin className="w-24 h-24 text-[#A33CFF]" />
            </div>
            <h3 className="font-bold text-xl text-white mb-3">Locais Reais</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Viu alguém interessante na academia ou na balada? Se a pessoa tiver Psiuu, você pode sinalizar interesse sem a vergonha de ir falar.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="glass-card p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF6A00]/40 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
              <Ghost className="w-24 h-24 text-[#FF6A00]" />
            </div>
            <h3 className="font-bold text-xl text-white mb-3">Zero Exposição</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              O app funciona como um "cofre". Você joga seus interesses lá dentro. Se o outro lado também jogar, o cofre abre. Se não, fica trancado para sempre.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-6 relative bg-[#0B0B0F]">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-black text-3xl md:text-5xl text-center mb-20">
            Como a mágica acontece
          </h2>

          <div className="grid md:grid-cols-4 gap-8 reveal">
            {/* Step 1 */}
            <div className="relative pt-8">
              <span className="step-number text-stroke-purple">01</span>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-[#6F2CF4]/20 flex items-center justify-center mb-4 border border-[#6F2CF4]">
                  <Download className="w-5 h-5 text-[#6F2CF4]" />
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Você Entra</h4>
                <p className="text-gray-500 text-sm">Crie seu perfil seguro. Importamos seus contatos como códigos criptografados (hashes).</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative pt-8">
              <span className="step-number">02</span>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-[#A33CFF]/20 flex items-center justify-center mb-4 border border-[#A33CFF]">
                  <CheckCircle2 className="w-5 h-5 text-[#A33CFF]" />
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Você marca quem ficaria</h4>
                <p className="text-gray-500 text-sm">O app mostra quem do seu ciclo está lá ou quem está no mesmo local que você. Selecione discretamente.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative pt-8">
              <span className="step-number">03</span>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-4 border border-white/20">
                  <RefreshCw className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-bold text-white text-lg mb-2">O Cruzamento</h4>
                <p className="text-gray-500 text-sm">O sistema verifica silenciosamente: "Essa pessoa também marcou você?".</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative pt-8">
              <span className="step-number" style={{ WebkitTextStrokeColor: 'rgba(255, 106, 0, 0.4)' }}>04</span>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-[#FF6A00]/20 flex items-center justify-center mb-4 border border-[#FF6A00] shadow-[0_0_15px_rgba(255,106,0,0.4)]">
                  <Zap className="w-6 h-6 text-[#FF6A00] fill-current" />
                </div>
                <h4 className="font-bold text-white text-lg mb-2">O Match</h4>
                <p className="text-gray-500 text-sm">Se for recíproco, <span className="text-[#FF6A00]">BINGO!</span> O chat abre, a identidade revela e vocês conversam.</p>
              </div>
            </div>
          </div>

          {/* Clarification Box */}
          <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-[#6F2CF4]/10 to-[#A33CFF]/10 border border-[#6F2CF4]/30 max-w-3xl mx-auto text-center reveal">
            <p className="text-gray-300 font-medium">
              <span className="text-[#FF6A00] font-bold">E se não for recíproco?</span> <br />
              Absolutamente nada acontece. A outra pessoa nunca recebe notificação de rejeição e nunca saberá que você tentou.
            </p>
          </div>
        </div>
      </section>

      {/* The "Safety Mechanism" Section */}
      <section className="py-20 px-6 bg-[#0E0E12] border-t border-white/5 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="font-display font-bold text-2xl md:text-4xl mb-6">O "Protocolo do Silêncio"</h2>
            <p className="text-gray-400 text-lg">
              Criamos o Psiuu porque sabemos que dar o primeiro passo é assustador.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 reveal">
            {/* Card Risk */}
            <div className="p-8 rounded-2xl bg-[#0B0B0F] border border-red-500/10 opacity-70 grayscale transition-all hover:grayscale-0 hover:opacity-100 group">
              <div className="flex items-center gap-3 mb-4 text-red-500/80 group-hover:text-red-500 transition-colors">
                <XCircle className="w-6 h-6" />
                <span className="font-bold uppercase tracking-wider text-sm">Apps Comuns / Vida Real</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Exposição pública, risco de print, medo de estragar a amizade ou ambiente de trabalho.
              </p>
            </div>

            {/* Card Reward */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-[#6F2CF4]/10 to-[#0B0B0F] border border-[#6F2CF4]/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#6F2CF4] blur-[60px] opacity-20"></div>
              <div className="flex items-center gap-3 mb-4 text-[#A33CFF]">
                <ShieldCheck className="w-6 h-6" />
                <span className="font-bold uppercase tracking-wider text-sm">No Psiuu</span>
              </div>
              <p className="text-white font-medium text-lg leading-relaxed">
                Só existe "Sim" ou "Silêncio". <br />
                <strong className="text-[#FF6A00]">Zero risco de constrangimento.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <footer className="py-24 px-6 relative overflow-hidden bg-gradient-to-b from-[#0B0B0F] to-[#150a20]" id="download">
        <div className="max-w-3xl mx-auto text-center relative z-10 reveal">
          <h2 className="font-display font-black text-4xl md:text-6xl mb-6">
            Descubra agora.
          </h2>
          <p className="text-xl text-gray-400 mb-10 font-light">
            O único risco é deixar a oportunidade passar e nunca saber quem foi.
          </p>

          <button className="btn-primary w-full md:w-auto px-12 py-6 rounded-xl font-bold text-white text-xl tracking-wide shadow-2xl shadow-purple-900/40 mb-8 hover:scale-105 transition-all">
            BAIXAR E DESCOBRIR
          </button>

          <p className="text-xs text-gray-600 font-mono">
            Disponível para iOS e Android • 100% Gratuito
          </p>

          <div className="mt-12 flex justify-center opacity-50">
            <Image src="/logo.png" alt="Psiuu Logo" width={150} height={100} className="grayscale brightness-200" />
          </div>
        </div>
      </footer>

      {/* Copyright */}
      <div className="bg-black py-8 text-center border-t border-white/5 relative z-20">
        <p className="text-gray-700 text-xs">© 2024 Psiuu. O empurrão certo, no momento certo.</p>
      </div>
    </div>
  );
}
