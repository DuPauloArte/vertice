import React, { useState, useEffect, useRef } from 'react';

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@400;600;700&display=swap');

  body {
      background-color: #030712;
      color: #ffffff;
      overflow-x: hidden;
      font-family: 'Inter', sans-serif;
  }

  .font-display { font-family: 'Space Grotesk', sans-serif; }

  ::-webkit-scrollbar { width: 8px; }
  ::-webkit-scrollbar-track { background: #030712; }
  ::-webkit-scrollbar-thumb { background: #1E3A8A; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: #00F0FF; }

  .glass-card {
      background: rgba(255, 255, 255, 0.02);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.05);
      transition: all 0.4s ease;
  }

  .glass-card:hover {
      background: rgba(255, 255, 255, 0.04);
      border-color: rgba(0, 240, 255, 0.3);
      transform: translateY(-5px);
      box-shadow: 0 10px 40px -10px rgba(0, 240, 255, 0.15);
  }

  .custom-scroll::-webkit-scrollbar { width: 4px; }
  .custom-scroll::-webkit-scrollbar-track { background: transparent; }
  .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }

  .text-gradient {
      background-size: 200% auto;
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-image: linear-gradient(to right, #0055FF, #00F0FF, #FFFFFF, #00F0FF, #0055FF);
  }

  .reveal {
      opacity: 0;
      transform: translateY(30px);
      transition: all 0.8s cubic-bezier(0.5, 0, 0, 1);
  }

  .reveal.active {
      opacity: 1;
      transform: translateY(0);
  }

  .bg-grid-pattern {
      background-image: 
          linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 40px 40px;
  }

  @keyframes blob {
      0% { transform: translate(0px, 0px) scale(1); }
      33% { transform: translate(30px, -50px) scale(1.1); }
      66% { transform: translate(-20px, 20px) scale(0.9); }
      100% { transform: translate(0px, 0px) scale(1); }
  }

  @keyframes text-shimmer {
      0% { background-position: 0% 50%; }
      100% { background-position: 100% 50%; }
  }

  .animate-blob { animation: blob 7s infinite; }
  .animate-text-shimmer { animation: text-shimmer 2.5s ease-out infinite alternate; }
  .animation-delay-2000 { animation-delay: 2s; }
  .animation-delay-4000 { animation-delay: 4s; }
`;

const BeforeAfterSlider = () => {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full aspect-[9/16] max-w-[340px] mx-auto rounded-3xl overflow-hidden border border-[#0055FF]/30 group bg-[#030712] select-none shadow-[0_0_40px_rgba(0,240,255,0.1)]">
      
      {/* IMAGEM DEPOIS (Fundo / Base) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Imagem tratada (DEPOIS) carregada da pasta public */}
        <div className="absolute inset-0 bg-[url('/after.jpeg')] bg-cover bg-center"></div>
        
        {/* Badge do Depois */}
        <div 
          className="absolute bottom-6 right-6 px-4 py-2 rounded-full bg-[#030712]/90 text-[#00F0FF] text-xs md:text-sm font-bold backdrop-blur-md border border-[#00F0FF]/30 z-10 transition-opacity duration-300 shadow-[0_0_15px_rgba(0,240,255,0.2)]"
          style={{ opacity: position > 65 ? 0 : 1 }}
        >
          Depois com nossa Tecnica
        </div>
      </div>

      {/* IMAGEM ANTES (Sobreposição com Clip-Path) */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {/* Imagem original (ANTES) carregada da pasta public */}
        <div className="absolute inset-0 bg-[url('/before.png')] bg-cover bg-center"></div>
        
        {/* Badge do Antes */}
        <div 
          className="absolute bottom-6 left-6 px-4 py-2 rounded-full bg-[#030712]/90 text-gray-400 text-xs md:text-sm font-bold backdrop-blur-md border border-[#0055FF]/30 z-10 transition-opacity duration-300"
          style={{ opacity: position < 35 ? 0 : 1 }}
        >
          Antes
        </div>
      </div>

      {/* Input Range Invisível (Controle Tátil e Mouse) */}
      <input 
        type="range" 
        min="0" 
        max="100" 
        value={position} 
        onChange={(e) => setPosition(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20 m-0 p-0"
      />

      {/* Linha Divisória Customizada e Puxador */}
      <div 
        className="absolute top-0 bottom-0 w-[2px] bg-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.8)] z-10 pointer-events-none flex items-center justify-center -translate-x-1/2"
        style={{ left: `${position}%` }}
      >
        {/* Knob (Puxador Visual) */}
        <div className="w-10 h-10 bg-[#030712] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.8)] border-2 border-[#00F0FF] text-[#00F0FF] transition-transform group-hover:scale-110">
          <i className="ph-fill ph-caret-left text-sm"></i>
          <i className="ph-fill ph-caret-right text-sm"></i>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('idle'); // idle, success
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // COLE AQUI O SEU JSON
  const dadosJson = {
    "id_projeto": "VT-8924",
    "arquivo_bruto": "captura_raw.nef",
    "processamento_ia": {
      "motor": "Vertice Core Vision v4",
      "upscale_resolve": "8K Ultra Sharp",
      "color_grading": "LUT_Neon_Ice_Profile.cube"
    },
    "intervencoes_cirurgicas": [
      "Reconstrução algorítmica de textura",
      "Recorte perfeito de background",
      "Dodge & Burn volumétrico localizado",
      "Injeção de reflexos hiper-realistas"
    ],
    "status_de_conversao": {
      "aumento_projetado_ctr": "+54.3%",
      "aprovacao": true
    }
  };

  // Injetar script dos ícones e gerenciar eventos globais de scroll
  useEffect(() => {
    // Injetar Phosphor Icons
    const script = document.createElement('script');
    script.src = "https://unpkg.com/@phosphor-icons/web";
    script.async = true;
    document.head.appendChild(script);

    // Navbar Scroll & Reveal Animation
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const reveals = document.querySelectorAll(".reveal");
      const windowHeight = window.innerHeight;
      reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    setTimeout(handleScroll, 100); // Trigger initial state

    return () => {
      document.head.removeChild(script);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleAudioToggle = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => {
          console.warn("Nenhum áudio definido ou erro ao reproduzir:", err);
          setIsPlaying(true); // Força mudança de estado visualmente caso não haja áudio
        });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus('success');
    setTimeout(() => {
      setIsModalOpen(false);
      setFormStatus('idle');
    }, 3000);
  };

  // Tracking do mouse para o efeito de glassmorphism
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div className="antialiased selection:bg-[#00F0FF] selection:text-[#030712]">
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />

      {/* Navigation */}
      <nav className={`fixed w-full z-50 top-0 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
        <div className="absolute inset-0 bg-[#030712]/60 backdrop-blur-md border-b border-white/5"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex justify-between items-center">
          {/* <a href="#" className="font-display font-bold text-2xl tracking-tighter text-white">
            Vertice<span className="text-[#00F0FF]">.</span>
          </a> */} <img className='max-w-40' src="/Logo.png" alt="Vertice Logo" />
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-400">
            <a href="#ia" className="hover:text-white transition-colors flex items-center gap-1">
              <i className="ph-fill ph-sparkle text-[#00F0FF]"></i> IA Edge
            </a>
            <a href="#servicos" className="hover:text-white transition-colors">Especialidades</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfólio</a>
            <a href="#audiovisual" className="hover:text-white transition-colors">Audiovisual</a>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2.5 rounded-full bg-white text-[#030712] font-semibold text-sm hover:scale-105 transition-transform shadow-[0_0_20px_rgba(0,240,255,0.2)]"
          >
            Atingir Próximo Nível
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#030712]">
          <div className="absolute inset-0 bg-grid-pattern z-0 opacity-40"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0055FF]/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#00F0FF]/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-white/10 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030712]/80 to-[#030712] z-0"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-[#00F0FF]/20 bg-[#00F0FF]/5 backdrop-blur-sm reveal">
            <span className="text-xs font-semibold tracking-wider text-[#00F0FF] uppercase">A Fronteira do Conhecimento Visual</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter leading-[1.1] mb-6 reveal" style={{ transitionDelay: '100ms' }}>
            Elevamos sua marca ao <br className="hidden md:block" />
            <span className="text-gradient animate-text-shimmer">próximo nível.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed reveal" style={{ transitionDelay: '200ms' }}>
            Ultrapasse os limites do comum. Criamos ecossistemas visuais baseados em estratégia, tecnologia e design de ponta para empresas que exigem o topo do mercado.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal" style={{ transitionDelay: '300ms' }}>
            <a href="#servicos" className="px-8 py-4 rounded-full bg-gradient-to-r from-[#0055FF] to-[#00F0FF] text-[#030712] font-bold text-lg hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all w-full sm:w-auto">
              Explorar Soluções
            </a>
            <button onClick={() => setIsModalOpen(true)} className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 transition-all w-full sm:w-auto flex items-center justify-center gap-2">
              Falar com Especialista <i className="ph ph-arrow-right text-[#00F0FF]"></i>
            </button>
          </div>

          {/* Audio Player */}
          <div className="mt-16 max-w-sm mx-auto reveal" style={{ transitionDelay: '400ms' }}>
            <div className="glass-card p-2 pr-6 rounded-full flex items-center gap-4 bg-[#030712]/40 border border-white/10 hover:border-[#00F0FF]/40 transition-all group">
              <button onClick={handleAudioToggle} className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-r from-[#0055FF] to-[#00F0FF] flex items-center justify-center text-[#030712] hover:scale-105 transition-transform shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                <i className={`ph-fill ${isPlaying ? 'ph-pause' : 'ph-play ml-1'} text-xl`}></i>
              </button>
              <div className="flex-1 text-left">
                <p className="text-sm font-display font-bold text-white flex items-center gap-2">
                  Manifesto Vertice
                  <span className="flex gap-0.5 h-2 items-end">
                    <span className={`w-0.5 h-full bg-[#00F0FF] ${isPlaying ? 'animate-pulse' : ''}`}></span>
                    <span className={`w-0.5 h-1.5 bg-[#00F0FF] ${isPlaying ? 'animate-pulse' : ''}`} style={{ animationDelay: '75ms' }}></span>
                    <span className={`w-0.5 h-2 bg-[#00F0FF] ${isPlaying ? 'animate-pulse' : ''}`} style={{ animationDelay: '150ms' }}></span>
                  </span>
                </p>
                <p className="text-xs text-gray-400">Ouça nossa visão de mercado</p>
              </div>
              {/* INSIRA O LINK DO SEU ÁUDIO NO SRC ABAIXO */}
              <audio ref={audioRef} src="/manifest.mp3" preload="metadata" onEnded={() => setIsPlaying(false)}></audio>
            </div>
          </div>
        </div>
      </header>

      {/* IA & Tecnologia Section */}
      <section id="ia" className="py-24 relative z-10 border-t border-white/5 bg-[#111827]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Visual / Gráfico */}
            <div className="relative reveal order-2 lg:order-1">
              <div className="absolute inset-0 bg-[#00F0FF]/10 blur-[100px] rounded-full"></div>
              <div className="relative glass-card p-1 rounded-3xl border border-white/10 bg-[#030712] overflow-hidden" onMouseMove={handleMouseMove}>
                <div className="absolute top-0 right-0 p-4 opacity-50"><i className="ph ph-cpu text-6xl text-[#00F0FF]"></i></div>
                <div className="w-full aspect-square bg-[url('/maestro.jpeg')] bg-cover bg-center rounded-[22px] mix-blend-luminosity opacity-40"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-[#030712] via-[#030712]/80 to-transparent rounded-[22px]"></div>
                
                {/* Elementos Flutuantes */}
                <div className="absolute bottom-10 left-10 glass-card p-4 rounded-xl border border-white/10 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF] animate-spin" style={{ animationDuration: '4s' }}>
                    <i className="ph ph-aperture text-xl"></i>
                  </div>
                  <div>
                    <p className="text-xs text-[#00F0FF] font-mono uppercase tracking-wider">Processamento</p>
                    <p className="text-sm font-bold text-white">Geração Algorítmica</p>
                  </div>
                </div>
                <div className="absolute top-10 right-10 glass-card p-3 rounded-xl border border-[#0055FF]/30 bg-[#0055FF]/10 backdrop-blur-md flex items-center gap-2">
                  <i className="ph-fill ph-check-circle text-[#0055FF]"></i>
                  <p className="text-xs font-bold text-white">Prompt Refinado</p>
                </div>
              </div>
            </div>

            {/* Textos */}
            <div className="reveal order-1 lg:order-2">
              <span className="text-[#00F0FF] font-semibold text-sm tracking-wider uppercase mb-2 flex items-center gap-2">
                <i className="ph-fill ph-magic-wand text-lg"></i> Simbiose Humano-Máquina
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">A Inteligência Artificial como Acelerador de Genialidade.</h2>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                Não somos reféns das ferramentas tradicionais. Na Vertice, o poder computacional da IA é direcionado por diretores de arte experientes para impulsionar seus resultados de forma brutal.
              </p>
              <ul className="space-y-4 text-sm text-gray-300">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 shrink-0 rounded-full bg-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF] mt-0.5"><i className="ph ph-lightning"></i></div>
                  <div>
                    <strong className="text-white block mb-1">Velocidade de Escala</strong>
                    Iteramos dezenas de variações de peças e mockups em frações do tempo normal, permitindo testes A/B agressivos em campanhas.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 shrink-0 rounded-full bg-[#0055FF]/20 flex items-center justify-center text-[#0055FF] mt-0.5"><i className="ph ph-eye"></i></div>
                  <div>
                    <strong className="text-white block mb-1">Precisão Visual Extrema</strong>
                    Utilizamos IA generativa para criar texturas, fundos hiper-realistas e modelos para rótulos que não existem em bancos de imagens comuns.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 shrink-0 rounded-full bg-white/10 flex items-center justify-center text-white mt-0.5"><i className="ph ph-trend-up"></i></div>
                  <div>
                    <strong className="text-white block mb-1">Design Orientado a Dados</strong>
                    Nossos criativos são desenhados com base no que os algoritmos de tráfego pago preferem ler, maximizando seu CTR.
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section id="servicos" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 reveal">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Arquitetura Visual Completa</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Engenharia estética e soluções integradas para negócios que operam na fronteira da inovação.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Rótulos e Etiquetas */}
            <div className="glass-card p-8 rounded-3xl lg:col-span-2 reveal group" onMouseMove={handleMouseMove}>
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#0055FF]/20 flex items-center justify-center text-[#0055FF] group-hover:bg-[#0055FF] group-hover:text-white transition-colors">
                  <i className="ph ph-package text-3xl"></i>
                </div>
                <span className="text-xs font-mono text-gray-500 border border-white/10 px-3 py-1 rounded-full">Produto Físico</span>
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Design de Rótulos e Etiquetas</h3>
              <p className="text-gray-400 text-sm mb-6">Precisão técnica e apelo visual extremo para embalagens de alto valor agregado (B2B e B2C).</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-gray-300">
                <li className="flex items-center gap-2"><i className="ph-fill ph-check-circle text-[#00F0FF]"></i> Criação de rótulos avançados</li>
                <li className="flex items-center gap-2"><i className="ph-fill ph-check-circle text-[#00F0FF]"></i> Etiquetas adesivas exclusivas</li>
                <li className="flex items-center gap-2"><i className="ph-fill ph-check-circle text-[#00F0FF]"></i> Galões, frascos e potes</li>
                <li className="flex items-center gap-2"><i className="ph-fill ph-check-circle text-[#00F0FF]"></i> Layout 360º (frente, verso, laterais)</li>
                <li className="flex items-center gap-2"><i className="ph-fill ph-check-circle text-[#00F0FF]"></i> Estruturação de dados técnicos</li>
                <li className="flex items-center gap-2"><i className="ph-fill ph-check-circle text-[#00F0FF]"></i> Conformidade com normas (ANVISA)</li>
                <li className="flex items-center gap-2"><i className="ph-fill ph-check-circle text-[#00F0FF]"></i> Mockups fotorrealistas em 3D</li>
              </ul>
            </div>

            {/* Redes Sociais */}
            <div className="glass-card p-8 rounded-3xl reveal group" onMouseMove={handleMouseMove}>
              <div className="w-14 h-14 rounded-2xl bg-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF] mb-6 group-hover:bg-[#00F0FF] group-hover:text-[#030712] transition-colors">
                <i className="ph ph-chart-line-up text-3xl"></i>
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Mídia & Criativos</h3>
              <p className="text-gray-400 text-sm mb-6">Peças concebidas algoritmicamente para maximizar conversão.</p>
              <div className="h-48 overflow-y-auto custom-scroll pr-2">
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-start gap-2"><i className="ph-fill ph-lightning mt-0.5 text-white"></i> Posts e Carrosséis de alto impacto</li>
                  <li className="flex items-start gap-2"><i className="ph-fill ph-lightning mt-0.5 text-white"></i> Criativos persuasivos para Ads</li>
                  <li className="flex items-start gap-2"><i className="ph-fill ph-lightning mt-0.5 text-white"></i> Design institucional e corporativo</li>
                  <li className="flex items-start gap-2"><i className="ph-fill ph-lightning mt-0.5 text-white"></i> Estruturas focadas em Vendas/Funil</li>
                  <li className="flex items-start gap-2"><i className="ph-fill ph-lightning mt-0.5 text-white"></i> Composições complexas</li>
                  <li className="flex items-start gap-2"><i className="ph-fill ph-lightning mt-0.5 text-white"></i> Variações para testes A/B</li>
                </ul>
              </div>
            </div>

            {/* Lançamentos */}
            <div className="glass-card p-8 rounded-3xl reveal group" onMouseMove={handleMouseMove}>
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6 group-hover:bg-white group-hover:text-[#030712] transition-colors">
                <i className="ph ph-rocket-launch text-3xl"></i>
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Lançamentos & Growth</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><i className="ph-fill ph-caret-right text-[#00F0FF]"></i> Identidade para lançamentos digitais</li>
                <li className="flex items-start gap-2"><i className="ph-fill ph-caret-right text-[#00F0FF]"></i> Layouts validados para conversão</li>
                <li className="flex items-start gap-2"><i className="ph-fill ph-caret-right text-[#00F0FF]"></i> Arquitetura de informação</li>
                <li className="flex items-start gap-2"><i className="ph-fill ph-caret-right text-[#00F0FF]"></i> Artes para campanhas ativas</li>
              </ul>
            </div>

            {/* Retoque */}
            <div className="glass-card p-8 rounded-3xl reveal group" onMouseMove={handleMouseMove}>
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <i className="ph ph-aperture text-3xl"></i>
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Retoque & Pós</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><i className="ph-fill ph-magic-wand text-blue-400"></i> Calibração e nitidez profissional</li>
                <li className="flex items-start gap-2"><i className="ph-fill ph-magic-wand text-blue-400"></i> Limpeza visual cirúrgica e recorte</li>
                <li className="flex items-start gap-2"><i className="ph-fill ph-magic-wand text-blue-400"></i> Manipulação de cenários</li>
              </ul>
            </div>

            {/* 3D Mockups */}
            <div className="glass-card p-8 rounded-3xl reveal group" onMouseMove={handleMouseMove}>
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:bg-cyan-500 group-hover:text-[#030712] transition-colors">
                <i className="ph ph-cube text-3xl"></i>
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Visualização 3D</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><i className="ph-fill ph-check text-cyan-400"></i> Simulação ambiental de produtos</li>
                <li className="flex items-start gap-2"><i className="ph-fill ph-check text-cyan-400"></i> Rótulos em superfícies complexas</li>
                <li className="flex items-start gap-2"><i className="ph-fill ph-check text-cyan-400"></i> Cenografia digital para balcões</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Portfólio Section */}
      <section id="portfolio" className="py-24 bg-[#030712] relative border-t border-white/5">
        <div className="absolute left-0 top-0 w-1/3 h-full bg-gradient-to-r from-[#0055FF]/5 to-transparent z-0 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 reveal">
            <div>
              <span className="text-[#00F0FF] font-semibold text-sm tracking-wider uppercase mb-2 block">Acervo Exclusivo</span>
              <h2 className="text-3xl md:text-5xl font-display font-bold">Nossa Assinatura Visual</h2>
            </div>
            <p className="text-gray-400 mt-4 md:mt-0 max-w-sm text-sm text-left md:text-right">
              Alguns dos projetos, rótulos e identidades que foram elevados ao padrão Vertice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4 reveal">
            
            <div className="md:col-span-2 md:row-span-2 glass-card rounded-2xl overflow-hidden group relative">
              <img src="/bionexus.jpeg" alt="Projeto 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/20 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform">
                <span className="px-3 py-1 rounded-full bg-[#00F0FF]/20 text-[#00F0FF] text-xs font-bold mb-2 inline-block backdrop-blur-md border border-[#00F0FF]/20">Produto Físico</span>
                <h3 className="text-xl font-bold text-white">Linha de Suplementação</h3>
              </div>
            </div>

            <div className="md:col-span-1 md:row-span-1 glass-card rounded-2xl overflow-hidden group relative">
              <img src="/rebranding.jpg" alt="Projeto 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-sm font-bold text-white">Rebranding Corporativo</h3>
              </div>
            </div>

            <div className="md:col-span-1 md:row-span-1 glass-card rounded-2xl overflow-hidden group relative">
              <img src="/bravino.jpeg" alt="Projeto 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-sm font-bold text-white">Ads de Alta Conversão</h3>
              </div>
            </div>

            <div className="md:col-span-2 md:row-span-1 glass-card rounded-2xl overflow-hidden group relative">
              <img src="surfacex.jpeg" alt="Projeto 4" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-lg font-bold text-white">Mockups Automotivos</h3>
              </div>
            </div>

          </div>

          <div className="mt-10 text-center reveal">
            <button onClick={() => setIsModalOpen(true)} className="inline-flex items-center gap-2 text-sm text-[#00F0FF] hover:text-white transition-colors font-bold uppercase tracking-wider bg-transparent border-none cursor-pointer">
              Fazer parte do acervo <i className="ph ph-arrow-right"></i>
            </button>
          </div>
        </div>
      </section>

      {/* Precisão Cirúrgica Section */}
      <section className="py-24 relative z-10 bg-[#030712] border-t border-white/5">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-full bg-gradient-to-r from-[#0055FF]/10 to-transparent z-0 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 reveal">
            <span className="text-[#00F0FF] font-semibold text-sm tracking-wider uppercase mb-2 flex items-center justify-center gap-2">
              <i className="ph-fill ph-sliders-horizontal text-lg"></i> Precisão Cirúrgica
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">O Poder do Retoque Vertice.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Arraste o controle para visualizar a transformação da captura em estado bruto para a manipulação visual final orientada a conversão.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-items-center reveal" style={{ transitionDelay: '200ms' }}>
            
            {/* Coluna 1: Slider de Antes e Depois (9:16) */}
            <div className="w-full">
              <BeforeAfterSlider />
            </div>

            {/* Coluna 2: Terminal JSON Viewer Simples (Mesmo Tamanho) */}
            <div className="w-full flex justify-center">
              <div className="glass-card rounded-3xl w-full max-w-[340px] aspect-[9/16] flex flex-col bg-[#030712] border border-[#0055FF]/30 overflow-hidden shadow-2xl relative" onMouseMove={handleMouseMove}>
                
                {/* Header do Terminal */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#0B1120] border-b border-[#0055FF]/30 shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <span className="text-gray-500 text-xs font-mono tracking-widest uppercase truncate ml-2">processamento.json</span>
                  <i className="ph ph-code text-gray-500 ml-2"></i>
                </div>

                {/* Corpo do Terminal (Renderizado a partir da variável JS) */}
                <div className="p-5 overflow-auto text-xs md:text-sm font-mono leading-loose custom-scroll bg-[#030712] flex-1 text-gray-300">
                  <pre>
                    {JSON.stringify(dadosJson, null, 2)}
                  </pre>
                </div>
                
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Audiovisual Section */}
      <section id="audiovisual" className="py-24 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full bg-gradient-to-l from-[#0055FF]/10 to-transparent z-0 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            <div className="space-y-6">
              <div className="glass-card p-8 rounded-3xl reveal" onMouseMove={handleMouseMove}>
                <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                  <i className="ph ph-buildings text-4xl text-[#00F0FF]"></i>
                  <h3 className="text-2xl font-display font-bold">Empresas & Indústrias</h3>
                </div>
                <p className="text-sm text-gray-400 mb-6">Soluções robustas e parametrizadas para nichos de alta exigência.</p>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]"></div> Rótulos para linha Pet e Saneantes</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]"></div> Rótulos para Suplementação (Nutracêuticos)</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]"></div> Materiais para Indústria Química</li>
                </ul>
              </div>

              <div className="glass-card p-8 rounded-3xl reveal" style={{ transitionDelay: '100ms' }} onMouseMove={handleMouseMove}>
                <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                  <i className="ph ph-briefcase text-4xl text-[#0055FF]"></i>
                  <h3 className="text-2xl font-display font-bold">Materiais Comerciais</h3>
                </div>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#0055FF]"></div> Propostas e apresentações institucionais</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#0055FF]"></div> Diagramação persuasiva de textos</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#0055FF]"></div> Design de pacotes (tiers) de serviço</li>
                </ul>
              </div>
            </div>

            <div className="glass-card p-10 rounded-3xl flex flex-col justify-center relative overflow-hidden reveal group" style={{ transitionDelay: '200ms' }} onMouseMove={handleMouseMove}>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-700 mix-blend-luminosity"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/80 to-transparent"></div>

              <div className="relative z-10">
                <div className="inline-block p-4 rounded-2xl bg-white/5 backdrop-blur-md mb-8 border border-white/10">
                  <i className="ph-fill ph-play-circle text-5xl text-[#00F0FF] animate-pulse"></i>
                </div>
                <h3 className="text-4xl font-display font-bold mb-4">Cinemática & <br/>Audiovisual</h3>
                <p className="text-gray-400 mb-8 text-lg">O movimento domina a atenção. Edição profissional para engajar e escalar.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-black/40 backdrop-blur-sm border border-white/5 p-4 rounded-xl hover:border-[#00F0FF]/30 transition-colors">
                    <i className="ph ph-video-camera text-xl text-[#00F0FF] mb-2"></i>
                    <h4 className="font-bold text-sm mb-1">Vídeos Curtos</h4>
                    <p className="text-xs text-gray-500">Edição dinâmica para Reels/TikToks.</p>
                  </div>
                  <div className="bg-black/40 backdrop-blur-sm border border-white/5 p-4 rounded-xl hover:border-[#0055FF]/30 transition-colors">
                    <i className="ph ph-microphone-stage text-xl text-[#0055FF] mb-2"></i>
                    <h4 className="font-bold text-sm mb-1">Vídeos Narrados</h4>
                    <p className="text-xs text-gray-500">VSLs e produções com locução.</p>
                  </div>
                  <div className="bg-black/40 backdrop-blur-sm border border-white/5 p-4 rounded-xl hover:border-white/30 transition-colors">
                    <i className="ph ph-user-focus text-xl text-white mb-2"></i>
                    <h4 className="font-bold text-sm mb-1">Formato UGC</h4>
                    <p className="text-xs text-gray-500">Conteúdo orgânico gerado para Ads.</p>
                  </div>
                  <div className="bg-black/40 backdrop-blur-sm border border-white/5 p-4 rounded-xl hover:border-[#00F0FF]/30 transition-colors">
                    <i className="ph ph-presentation-chart text-xl text-[#00F0FF] mb-2"></i>
                    <h4 className="font-bold text-sm mb-1">Showcase de Produto</h4>
                    <p className="text-xs text-gray-500">Apresentação cinematográfica do serviço.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="contato" className="py-32 relative overflow-hidden flex items-center justify-center border-t border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0055FF]/20 via-[#030712] to-[#00F0FF]/20 opacity-50"></div>
        <div className="absolute inset-0 backdrop-blur-[100px]"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center reveal">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Pronto para dominar <br className="hidden md:block"/>o seu mercado?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
            O design amador ancora sua empresa no passado. O design de vanguarda catapulta sua marca para a liderança.
          </p>
          <button onClick={() => setIsModalOpen(true)} className="group relative px-10 py-5 bg-white text-[#030712] font-bold text-lg rounded-full overflow-hidden inline-flex items-center gap-3 transition-transform hover:scale-105">
            <span className="relative z-10">Iniciar Plano de Ascensão</span>
            <i className="ph ph-arrow-right relative z-10 group-hover:translate-x-1 transition-transform"></i>
            <div className="absolute inset-0 bg-gradient-to-r from-[#00F0FF] to-[#0055FF] opacity-0 group-hover:opacity-20 transition-opacity"></div>
          </button>
          <p className="text-sm text-gray-500 mt-6"><i className="ph-fill ph-lock-key"></i> Consultoria estratégica e confidencial.</p>
        </div>
      </section>

      {/* Fundadores Section */}
      <section id="fundadores" className="py-24 relative z-10 border-t border-white/5 bg-[#030712]">
        <div className="absolute left-0 top-0 w-1/4 h-full bg-gradient-to-r from-[#0055FF]/5 to-transparent z-0 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 reveal">
            <span className="text-[#00F0FF] font-semibold text-sm tracking-wider uppercase mb-2 flex items-center justify-center gap-2">
              <i className="ph-fill ph-users text-lg"></i> Liderança
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Mentes por trás da Vertice.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Combinamos visão estratégica e excelência técnica para elevar o padrão do seu mercado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Fundador 1 */}
            <div className="glass-card p-10 rounded-3xl group flex flex-col items-center text-center reveal" onMouseMove={handleMouseMove}>
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[#0055FF]/30 mb-6 group-hover:border-[#00F0FF]/50 transition-colors shadow-[0_0_30px_rgba(0,85,255,0.2)]">
                <img src="/founder_one.jpeg" alt="Founder_One" className="w-full h-full object-cover scale-100 grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-1">Lucas Barbosa</h3>
              <span className="text-[#00F0FF] text-sm font-mono mb-6 uppercase tracking-wider">Fundador / Direção de Arte e Espec. em Rótulos Industriais</span>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Designer Gráfico com seis anos de atuação no desenvolvimento de soluções visuais para marcas, produtos e comunicação comercial. Crio identidades visuais, logomarcas, rótulos, embalagens e peças digitais com foco em estratégia, acabamento técnico e valorização da marca.
              </p>
              {/* <div className="flex gap-3 mt-auto">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#0055FF] transition-colors text-white"><i className="ph-fill ph-linkedin-logo text-lg"></i></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#00F0FF] transition-colors text-white group-hover:text-[#030712]"><i className="ph-fill ph-instagram-logo text-lg"></i></a>
              </div> */}
            </div>

            {/* Fundador 2 */}
            <div className="glass-card p-10 rounded-3xl group flex flex-col items-center text-center reveal" style={{ transitionDelay: '100ms' }} onMouseMove={handleMouseMove}>
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[#0055FF]/30 mb-6 group-hover:border-[#00F0FF]/50 transition-colors shadow-[0_0_30px_rgba(0,85,255,0.2)]">
                <img src="/founder_two.jpg" alt="Founder_two" className="w-full h-full object-cover scale-130 grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-1">Jose Paulo Souza</h3>
              <span className="text-[#00F0FF] text-sm font-mono mb-6 uppercase tracking-wider">Fundador / Diretor 3D e Espec. em IA Generativa</span>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Há mais de uma década no mercado, minha área de maior atuação é no desenvolvimento 3D. Já desenvolvi projetos arquitetônicos e industriais para diversas empresas. Após o surgimento da inteligência artificial, me especializei no ramo e hoje sou especialista em criação de personagens consistentes e perfeitos para divulgação de marcas e produtos.
              
              </p>
              {/* <div className="flex gap-3 mt-auto">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#0055FF] transition-colors text-white"><i className="ph-fill ph-linkedin-logo text-lg"></i></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#00F0FF] transition-colors text-white group-hover:text-[#030712]"><i className="ph-fill ph-instagram-logo text-lg"></i></a>
              </div> */}
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="font-display font-bold text-xl tracking-tighter text-white">Vertice<span className="text-[#00F0FF]">.</span></span>
            <p className="text-gray-500 text-sm mt-2">A Fronteira do Conhecimento Visual © 2026</p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#00F0FF]/20 hover:text-[#00F0FF] transition-colors text-white"><i className="ph-fill ph-instagram-logo text-xl"></i></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#0055FF]/20 hover:text-[#0055FF] transition-colors text-white"><i className="ph-fill ph-behance-logo text-xl"></i></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors text-white"><i className="ph-fill ph-linkedin-logo text-xl"></i></a>
          </div>
        </div>
      </footer>

      {/* Modal React */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity">
          <div className="bg-[#111827] border border-white/10 rounded-3xl p-8 max-w-md w-full relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <i className="ph ph-x text-2xl"></i>
            </button>
            
            <h3 className="text-2xl font-display font-bold mb-2">Eleve seu patamar.</h3>
            <p className="text-gray-400 text-sm mb-6">Informe seus dados. Nossos diretores de arte farão uma análise de viabilidade do seu projeto.</p>
            
            {formStatus === 'success' ? (
              <div className="text-center py-8">
                <i className="ph-fill ph-check-circle text-5xl text-[#00F0FF] mb-4"></i>
                <p className="text-xl font-bold">Solicitação Registrada.</p>
                <p className="text-gray-400 text-sm mt-2">Nossa equipe entrará em contato em breve.</p>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleFormSubmit}>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase">Nome / Empresa</label>
                  <input type="text" required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00F0FF] transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase">WhatsApp de Contato</label>
                  <input type="tel" required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00F0FF] transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase">Foco Principal</label>
                  <select className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00F0FF] transition-colors appearance-none">
                    <option>Rótulos e Produto Físico</option>
                    <option>Mídia, Criativos e Growth</option>
                    <option>Identidade Visual & Branding</option>
                    <option>Produção Audiovisual</option>
                    <option>Consultoria Completa</option>
                  </select>
                </div>
                <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-[#0055FF] to-[#00F0FF] text-[#030712] font-bold hover:opacity-90 transition-opacity mt-4 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                  Solicitar Avaliação
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}