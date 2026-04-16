import React, { useState, useEffect } from 'react';
import { ArrowRight, MapPin, Check, ChevronRight, Menu, X, ShieldCheck, Waves } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

export default function LpRiio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', whatsapp: '' });
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const textY = useTransform(scrollY, [0, 500], [0, 150]);

  useEffect(() => {
    document.title = 'RIIO by Piero Lissoni | Lançamento Frente Mar na Barra';
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'O último grande terreno frente ao mar da Barra da Tijuca. 132 residências de 262m² a 1.042m² assinadas por Piero Lissoni.');

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Lead capturado:', formData);
    alert('Obrigado! Um consultor Tegra entrará em contato pelo WhatsApp.');
    setFormData({ name: '', whatsapp: '' });
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  } as const;

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  } as const;

  return (
    <div className="min-h-screen bg-[#0A1628] text-[#F8F9FA] font-sans selection:bg-[#D4AF37] selection:text-white overflow-hidden">
      
      {/* HEADER FIXO - GLASSMORPHISM */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${scrolled ? 'bg-[#0A1628]/80 backdrop-blur-xl border-white/10 py-4' : 'bg-transparent border-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="text-2xl font-light tracking-widest text-white flex items-center gap-3">
            <Waves className="text-[#D4AF37]" size={28} />
            <span className="font-bold">RIIO</span>
            <span className="text-xs uppercase tracking-widest text-white/60 hidden sm:inline-block">by Piero Lissoni</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase text-white/80">
            <a href="#projeto" className="hover:text-[#D4AF37] transition-colors">O Projeto</a>
            <a href="#plantas" className="hover:text-[#D4AF37] transition-colors">Plantas</a>
            <a href="#lazer" className="hover:text-[#D4AF37] transition-colors">Lazer</a>
            <a href="#localizacao" className="hover:text-[#D4AF37] transition-colors">Localização</a>
            <a 
              href="#contato" 
              className="bg-white/10 hover:bg-[#D4AF37] border border-white/20 hover:border-[#D4AF37] text-white px-6 py-2.5 rounded-full backdrop-blur-md transition-all duration-300"
            >
              Falar com Especialista
            </a>
          </nav>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* MENU MOBILE ANIMADO */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-40 bg-[#0A1628]/95 pt-32 px-6"
          >
            <div className="flex flex-col gap-8 text-2xl font-light text-center">
              <a href="#projeto" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-[#D4AF37]">O Projeto</a>
              <a href="#plantas" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-[#D4AF37]">Plantas</a>
              <a href="#lazer" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-[#D4AF37]">Lazer</a>
              <a href="#localizacao" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-[#D4AF37]">Localização</a>
              <a href="#contato" onClick={() => setIsMenuOpen(false)} className="bg-[#D4AF37] text-white px-5 py-4 rounded-full mt-8 text-lg font-medium tracking-widest uppercase">
                Falar com Especialista
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SEÇÃO 1 - CINEMATOGRAPHIC HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="/riiobypiero/8 - Landing Page Riio by Piero.webp" 
            alt="Ocean Waves" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/40 via-[#0A1628]/20 to-[#0A1628] mix-blend-multiply"></div>
        </motion.div>
        
        <motion.div 
          style={{ y: textY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center mt-20"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="inline-block py-1.5 px-4 bg-white/5 backdrop-blur-md border border-white/10 text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase mb-8 rounded-full"
          >
            LANÇAMENTO — BARRA DA TIJUCA, RIO DE JANEIRO
          </motion.span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 leading-[1.1] max-w-4xl mx-auto text-white drop-shadow-2xl">
            <span className="font-light italic text-white/80">Quando este prédio ficar pronto,</span> não vai existir outro terreno assim na Barra da Tijuca.
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 font-light mb-10 max-w-3xl mx-auto drop-shadow-md">
            O RIIO by Piero Lissoni é o último grande terreno frente ao mar da Barra. 30.000m² na Av. Lúcio Costa. 132 residências de 262m² a 1.042m². Assinado integralmente por Piero Lissoni.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
          >
            <a 
              href="#contato" 
              className="inline-flex items-center gap-3 bg-[#D4AF37] hover:bg-white hover:text-[#0A1628] text-white px-10 py-5 rounded-full text-sm font-bold uppercase tracking-[0.2em] transition-all duration-500 shadow-[0_0_40px_rgba(212,175,55,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)]"
            >
              Ver plantas e condições agora
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
        </motion.div>
      </section>

      {/* SEÇÃO 2 - ÂNCORA EMOCIONAL */}
      <section className="py-32 bg-[#0A1628] px-6 relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
           <div className="absolute w-[800px] h-[800px] rounded-full bg-[#D4AF37] blur-[150px] -top-[400px] -left-[400px]"></div>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <motion.p variants={fadeUpVariant} className="text-3xl md:text-5xl text-white font-serif leading-tight mb-12">
            Imóvel frente ao mar no Rio não é investimento.<br />
            <span className="text-[#D4AF37] italic">É raridade.</span>
          </motion.p>
          <motion.p variants={fadeUpVariant} className="text-lg md:text-xl text-white/60 font-light leading-relaxed mb-8 max-w-3xl mx-auto">
            Terrenos com 30.000m² na orla da Barra não aparecem mais. O que aparece são projetos menores, mais densos, mais longe do mar. O RIIO existe porque um terreno único ficou disponível uma vez. Não vai ficar de novo.
          </motion.p>
          <motion.p variants={fadeUpVariant} className="text-lg md:text-xl text-white/60 font-light leading-relaxed max-w-3xl mx-auto">
            Quem compra agora compra o ativo. Quem espera compra a história de quem comprou.
          </motion.p>
        </motion.div>
      </section>

      {/* SEÇÃO 3 - ARCHITECTURAL SHOWCASE (O PROJETO) */}
      <section id="projeto" className="py-24 bg-white text-[#0A1628] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="w-full lg:w-1/2 relative group"
            >
              <div className="absolute -inset-4 bg-[#D4AF37]/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              <img 
                src="/riiobypiero/7 - Landing Page Riio by Piero.webp" 
                alt="Arquitetura RIIO" 
                className="w-full h-[70vh] object-cover rounded-sm relative z-10 shadow-2xl"
              />
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="w-full lg:w-1/2"
            >
              <motion.span variants={fadeUpVariant} className="text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Exclusividade</motion.span>
              <motion.h2 variants={fadeUpVariant} className="text-4xl md:text-5xl font-serif mb-12">
                O que o RIIO entrega que <span className="italic text-gray-400">nenhum outro projeto</span> na Barra entrega
              </motion.h2>
              
              <div className="space-y-6 mb-12">
                {[
                  { title: "Vista Definitiva", desc: "Vista permanente para o Atlântico em todas as unidades. Não existe bloco na frente. Nunca vai existir." },
                  { title: "Espaços Amplos", desc: "Apartamentos de 262m² a 1.042m² com 4 a 6 suítes. Varandas que integram o living ao mar." },
                  { title: "Penthouses", desc: "Penthouses com piscina privativa, rooftop e vista de 180 graus para o oceano." },
                  { title: "Baixa Densidade", desc: "30.000m² de terreno para 132 famílias. Menos de 5 famílias por bloco em média." },
                  { title: "Paisagismo", desc: "Jardins e áreas externas assinados por Benedito Abbud. O mesmo paisagista do Jardim da Hípica e do Inhotim." },
                  { title: "Assinatura Integral", desc: "Arquitetura, interiores e paisagismo assinados pelo mesmo estúdio. Lissoni e Partners, de Milão. Sem terceirização." }
                ].map((item, index) => (
                  <motion.div variants={fadeUpVariant} key={index} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-[#0A1628]/5 flex items-center justify-center shrink-0 border border-[#0A1628]/10 mt-1">
                      <span className="text-[#D4AF37] font-serif text-lg">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                      <p className="text-gray-600 font-light leading-relaxed text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.a variants={fadeUpVariant} href="#contato" className="inline-flex items-center gap-2 text-[#0A1628] font-bold uppercase tracking-widest text-sm hover:text-[#D4AF37] transition-colors group">
                Falar com especialista pelo WhatsApp 
                <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 4 - GALERIA WEBGL (SIMULADA COM FRAMER) */}
      <section id="plantas" className="py-32 bg-[#0A1628] px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Escolha a planta que <span className="italic text-[#D4AF37]">faz sentido para você</span></h2>
            <p className="text-white/60 text-lg max-w-3xl mx-auto font-light">
              Todas as unidades têm varanda integrada ao living, suíte master com closet duplo e vista para o mar. Nenhuma unidade dá fundo para outro bloco.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {[
              { type: "Apartamento de 4 Suítes", size: "262m²", img: "/riiobypiero/1 - Landing Page Riio by Piero.webp" },
              { type: "Apartamento de 4 Suítes (Opção 2)", size: "262m²", img: "/riiobypiero/2 - Landing Page Riio by Piero.webp" },
              { type: "Apartamento de 5 Suítes", size: "506m²", img: "/riiobypiero/3 - Landing Page Riio by Piero.webp" },
              { type: "Penthouse", size: "A partir de 524m²", img: "/riiobypiero/4 - Landing Page Riio by Piero.webp" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.8 }}
                className="group relative h-[500px] overflow-hidden rounded-sm cursor-pointer"
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-700 z-10"></div>
                <img 
                  src={item.img} 
                  alt={item.type} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/40 to-transparent">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-[#D4AF37] text-xs font-bold tracking-[0.2em] uppercase mb-2 block">{item.size}</span>
                    <h3 className="text-3xl font-serif text-white">{item.type}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a href="#contato" className="inline-block border border-white/20 text-white hover:bg-white hover:text-[#0A1628] px-10 py-4 rounded-full uppercase tracking-widest text-sm font-bold transition-all duration-300">
              Receber plantas completas pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO 5 - LOCALIZAÇÃO E BAIRRO */}
      <section id="localizacao" className="py-24 bg-white text-[#0A1628] px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="flex items-center gap-3 text-[#D4AF37] mb-6">
              <MapPin size={24} />
              <span className="text-xs font-bold tracking-widest uppercase">Localização</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif mb-8">
              Av. Lúcio Costa, 4.900 — <br />
              <span className="italic text-gray-400">frente ao mar da Barra da Tijuca</span>
            </h2>
            <p className="text-gray-600 text-lg font-light leading-relaxed mb-12">
              Dois minutos a pé até a areia. Cinco minutos de carro até o VillageMall. Fácil acesso à Zona Sul e ao aeroporto. O endereço reúne o que a maioria dos compradores procura em dois imóveis diferentes: qualidade de vida e praticidade urbana no mesmo lugar.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-serif text-[#0A1628] mb-1">2 min</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">a pé — Praia da Barra</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-[#0A1628] mb-1">5 min</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">de carro — VillageMall</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-[#0A1628] mb-1">8 min</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">de carro — BarraShopping</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-[#0A1628] mb-1">30 min</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">de carro — Aeroporto Santos Dumont</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 h-[500px] relative rounded-sm overflow-hidden group shadow-2xl"
          >
            <img 
              src="/riiobypiero/5 - Landing Page Riio by Piero.webp" 
              alt="Mapa Barra da Tijuca" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#0A1628]/10 group-hover:bg-transparent transition-colors duration-500"></div>
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO 6 - FOTOS DO EMPREENDIMENTO E LAZER */}
      <section id="lazer" className="py-24 bg-[#0A1628] px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-white text-center mb-16"
          >
            Um espetáculo <span className="italic text-[#D4AF37]">particular</span>
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { img: "/riiobypiero/7 - Landing Page Riio by Piero.webp", leg: "Piscina panorâmica no nível do térreo com vista para o Atlântico" },
              { img: "/riiobypiero/8 - Landing Page Riio by Piero.webp", leg: "Living de apartamento tipo integrado à varanda e ao mar" },
              { img: "/riiobypiero/9 - Landing Page Riio by Piero.webp", leg: "Jardins internos assinados por Benedito Abbud" },
              { img: "/riiobypiero/10 - Landing Page Riio by Piero.webp", leg: "Área de spa e wellness com acabamento em pedra natural" },
              { img: "/riiobypiero/11 - Landing Page Riio by Piero.webp", leg: "Rooftop de penthouse com piscina privativa e vista de 180 graus" },
              { img: "/riiobypiero/12 - Landing Page Riio by Piero.webp", leg: "Vista aérea do terreno de 30.000m² e a orla da Barra" }
            ].map((foto, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group overflow-hidden aspect-video rounded-sm"
              >
                <img 
                  src={foto.img} 
                  alt={foto.leg} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/90 via-[#0A1628]/20 to-transparent flex items-end p-6 opacity-80 group-hover:opacity-100 transition-opacity">
                  <span className="text-white font-medium tracking-wide">{foto.leg}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 7 - ASSINATURA PIERO LISSONI (PARALLAX) */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/riiobypiero/13 - Landing Page Riio by Piero.webp" 
            alt="Piero Lissoni" 
            className="w-full h-full object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-[#0A1628]/80 mix-blend-multiply"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative z-10 max-w-4xl mx-auto text-center px-6"
        >
          <div className="w-20 h-[1px] bg-[#D4AF37] mx-auto mb-8"></div>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-white leading-tight">
            Por que a assinatura de Lissoni importa para o valor do seu imóvel
          </h2>
          <div className="space-y-6 text-lg text-white/80 font-light leading-relaxed mb-8">
            <p>
              Piero Lissoni não é só um arquiteto famoso. É o diretor de arte de marcas como Boffi, Living Divani e Sanlorenzo. Vencedor do Compasso d'Oro, o Oscar do design industrial. Seus projetos estão em Milão, Nova York e Miami.
            </p>
            <p>
              No Brasil, o RIIO é o primeiro e único projeto com assinatura completa da Lissoni e Partners. Isso significa que arquitetura, interiores, paisagismo e materiais foram pensados como um único projeto, não como partes separadas. O resultado é um imóvel com identidade visual coesa, difícil de datar e impossível de reproduzir.
            </p>
            <p className="text-[#D4AF37] font-medium">
              Imóveis com assinatura reconhecida internacionalmente têm histórico de valorização acima da média de mercado em qualquer cidade do mundo.
            </p>
          </div>
        </motion.div>
      </section>

      {/* SEÇÃO 8 - INVESTIMENTO E VALORIZAÇÃO */}
      <section className="py-24 bg-[#050B14] px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
              O que os dados dizem sobre <span className="italic text-[#D4AF37]">comprar o RIIO hoje</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center md:text-left"
            >
              <div className="text-5xl font-serif text-[#D4AF37] mb-4">29,28%</div>
              <p className="text-white/80 font-light leading-relaxed">
                Valorização dos lançamentos de luxo no Rio no primeiro trimestre de 2025. Maior alta do Brasil no segmento.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center md:text-left"
            >
              <div className="text-4xl lg:text-5xl font-serif text-[#D4AF37] mb-4">R$ 40.300/m²</div>
              <p className="text-white/80 font-light leading-relaxed mt-4">
                Preço médio do Leblon hoje. O Jardim Oceânico na Barra já passa de R$ 34.000/m². A convergência está em curso.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center md:text-left"
            >
              <div className="text-5xl font-serif text-[#D4AF37] mb-4">30.000m²</div>
              <p className="text-white/80 font-light leading-relaxed">
                Tamanho do terreno do RIIO. Não existe outro disponível nessa escala frente ao mar da Barra.
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <p className="text-white/60 font-light text-lg italic">
              Lançamentos de luxo frente ao mar não ficam parados. O RIIO já tem fila de interesse antes de abrir comercialmente. Quem entra agora negocia nas condições de lançamento.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO 9 - CTA FINAL (GLASSMORPHISM FORM) */}
      <section id="contato" className="relative py-32 px-6 flex items-center justify-center min-h-screen">
        <div className="absolute inset-0 z-0">
          <img 
            src="/riiobypiero/14 - Landing Page Riio by Piero.webp" 
            alt="Ocean Texture" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0A1628]/60 backdrop-blur-sm"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-xl w-full bg-white/5 backdrop-blur-2xl p-10 md:p-14 rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        >
          <div className="text-center mb-12">
            <Waves className="text-[#D4AF37] mx-auto mb-6" size={40} />
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-white">
              132 unidades. Terreno único. Sem segunda chance.
            </h2>
            <p className="text-white/60 font-light text-sm">
              Receba o book completo com plantas, tipologias e condições de lançamento diretamente pelo WhatsApp. Atendimento com especialista em até 2 horas úteis.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="relative group">
              <input 
                type="text" 
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#D4AF37] focus:bg-black/40 transition-all placeholder-transparent peer"
                placeholder="Nome Completo"
              />
              <label htmlFor="name" className="absolute left-5 top-4 text-white/40 text-sm transition-all peer-focus:-top-2.5 peer-focus:text-xs peer-focus:bg-[#0A1628] peer-focus:px-2 peer-focus:text-[#D4AF37] peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-[#0A1628] peer-valid:px-2">
                Nome Completo
              </label>
            </div>
            
            <div className="relative group">
              <input 
                type="tel" 
                id="whatsapp"
                required
                value={formData.whatsapp}
                onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#D4AF37] focus:bg-black/40 transition-all placeholder-transparent peer"
                placeholder="Número do WhatsApp"
              />
              <label htmlFor="whatsapp" className="absolute left-5 top-4 text-white/40 text-sm transition-all peer-focus:-top-2.5 peer-focus:text-xs peer-focus:bg-[#0A1628] peer-focus:px-2 peer-focus:text-[#D4AF37] peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-[#0A1628] peer-valid:px-2">
                Número do WhatsApp
              </label>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B49020] hover:from-[#B49020] hover:to-[#D4AF37] text-[#0A1628] font-bold uppercase tracking-widest py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:shadow-[#D4AF37]/20 mt-4"
            >
              Receber o book completo pelo WhatsApp
            </button>
            
            <p className="text-center text-xs text-white/40 mt-6 flex items-center justify-center gap-2">
              <ShieldCheck size={14} className="text-[#D4AF37]" /> Suas informações não são compartilhadas com terceiros.
            </p>
          </form>
        </motion.div>
      </section>

      {/* RODAPÉ MINIMALISTA */}
      <footer className="bg-[#050B14] py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="text-2xl font-light tracking-widest text-white">TEGRA Incorporadora</div>
            <div className="text-[10px] font-bold tracking-[0.3em] text-[#D4AF37]">LISSONI & PARTNERS</div>
          </div>
          <div className="text-white/30 text-xs max-w-md text-center md:text-right font-light leading-relaxed">
            Av. Lúcio Costa, 4.900, Barra da Tijuca, Rio de Janeiro<br/>
            Material de divulgação. Imagens ilustrativas. Sujeito a alterações conforme memorial de incorporação registrado em 21/10/2025.
          </div>
        </div>
      </footer>

    </div>
  );
}
