import React, { useState, useEffect } from 'react';
import { ArrowRight, MapPin, Check, Menu, X, Leaf, Trees, Wind, Flower2 } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

export default function LpJardimHipica() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', whatsapp: '' });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  const leafY1 = useTransform(scrollY, [0, 1000], [0, -200]);
  const leafY2 = useTransform(scrollY, [0, 1000], [0, -100]);

  useEffect(() => {
    document.title = 'Jardim da Hípica | Resort Urbano Lavvi em Santo Amaro';
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', '50.000m² de terreno no meio de São Paulo. Apartamentos de 84m² a 276m² em frente ao Clube Hípico de Santo Amaro.');

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Lead capturado:', formData);
    alert('Obrigado! A equipe Lavvi entrará em contato pelo WhatsApp.');
    setFormData({ name: '', whatsapp: '' });
  };

  // Cores biofílicas
  const colors = {
    forest: '#2D5016',
    earth: '#8B4513',
    sky: '#87CEEB',
    sand: '#FDFBF7',
    leaf: '#4A7C2A'
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D5016] font-sans selection:bg-[#2D5016] selection:text-white overflow-hidden">
      
      {/* HEADER ORGÂNICO */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#FDFBF7]/80 backdrop-blur-xl border-b border-[#2D5016]/10">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="text-xl font-bold tracking-widest uppercase text-[#2D5016] flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-tl-full rounded-br-full bg-[#2D5016] flex items-center justify-center">
              <Trees size={20} className="text-[#FDFBF7]" />
            </div>
            Jardim da Hípica
          </motion.div>
          
          <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide">
            {['O Projeto', 'Plantas', 'Lazer', 'Localização'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="relative group py-2 text-[#2D5016]/70 hover:text-[#2D5016] transition-colors"
              >
                {item}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#4A7C2A] group-hover:w-full transition-all duration-300 rounded-full"></span>
              </a>
            ))}
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contato" 
              className="bg-[#2D5016] text-[#FDFBF7] px-8 py-3 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm transition-all shadow-[0_10px_30px_rgba(45,80,22,0.2)] hover:shadow-[0_15px_40px_rgba(45,80,22,0.3)] hover:bg-[#1A300D]"
            >
              Agendar Visita
            </motion.a>
          </nav>

          <button 
            className="md:hidden text-[#2D5016]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </header>

      {/* MENU MOBILE ORGÂNICO */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at top right)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[#2D5016] pt-32 px-6"
          >
            <div className="flex flex-col gap-8 text-2xl font-serif text-center">
              {['O Projeto', 'Plantas', 'Lazer', 'Localização'].map((item, i) => (
                <motion.a 
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  onClick={() => setIsMenuOpen(false)} 
                  className="text-[#FDFBF7]/80 hover:text-[#FDFBF7]"
                >
                  {item}
                </motion.a>
              ))}
              <motion.a 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                href="#contato" 
                onClick={() => setIsMenuOpen(false)} 
                className="bg-[#FDFBF7] text-[#2D5016] px-8 py-4 rounded-tl-3xl rounded-br-3xl mt-8 text-lg font-bold tracking-widest uppercase shadow-xl mx-auto"
              >
                Agendar Visita
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SEÇÃO 1 - LIVING GARDEN HERO */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#FDFBF7]">
        {/* Folhas decorativas parallax */}
        <motion.div 
          style={{ y: leafY1, x: mousePos.x }} 
          className="absolute -right-20 top-40 w-96 h-96 bg-[url('/jardimhipica/planta.webp')] bg-contain bg-no-repeat opacity-20 blur-[2px] z-0"
        />
        <motion.div 
          style={{ y: leafY2, x: -mousePos.x }} 
          className="absolute -left-32 bottom-20 w-[500px] h-[500px] bg-[url('/jardimhipica/planta.webp')] bg-contain bg-no-repeat opacity-15 blur-[4px] z-0"
        />

        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:w-1/2"
          >
            <div className="flex items-center gap-3 mb-8">
              <Wind className="text-[#8B4513]" size={20} />
              <span className="text-[#8B4513] text-xs font-bold tracking-[0.2em] uppercase">LANÇAMENTO — SANTO AMARO, ZONA SUL DE SÃO PAULO</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-6xl font-serif mb-8 leading-[1.1] text-[#2D5016]">
              Um terreno de 50.000m² no meio de São Paulo com verde que <span className="italic text-[#4A7C2A]">ninguém vai construir na sua frente.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#2D5016]/70 mb-10 font-light leading-relaxed max-w-lg">
              O Jardim da Hípica é um lançamento da Lavvi em frente ao Clube Hípico de Santo Amaro. Quatro torres. Apartamentos de 84m² a 276m². Lazer com piscina de raia de 60m, academia de 600m² e concierge operado pela CBRE.
            </p>
            
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contato" 
              className="inline-flex items-center gap-4 bg-[#2D5016] text-[#FDFBF7] px-10 py-5 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md text-sm font-bold uppercase tracking-widest transition-all shadow-[0_20px_40px_rgba(45,80,22,0.2)]"
            >
              Ver plantas e condições agora
              <ArrowRight size={20} />
            </motion.a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="lg:w-1/2 relative h-[600px] w-full"
          >
            {/* Máscara Orgânica (Blob) */}
            <div className="absolute inset-0 bg-[#2D5016]/5 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-[blob_10s_infinite_alternate] overflow-hidden border border-[#2D5016]/10">
              <img 
                src="/jardimhipica/11 - Landing Page Jardim Hipica.webp" 
                alt="Jardim da Hípica" 
                className="w-full h-full object-cover mix-blend-multiply opacity-90"
              />
            </div>
            
            {/* Floating Element */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 bg-white p-6 rounded-tl-2xl rounded-br-2xl shadow-xl flex items-center gap-4 border border-[#2D5016]/10"
            >
              <div className="w-12 h-12 rounded-full bg-[#FDFBF7] flex items-center justify-center text-[#2D5016]">
                <Leaf size={24} />
              </div>
              <div>
                <div className="text-2xl font-serif text-[#2D5016]">50.000m²</div>
                <div className="text-xs font-bold tracking-widest uppercase text-[#8B4513]">de Terreno Total</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO 2 - ÂNCORA EMOCIONAL */}
      <section className="py-32 bg-[#FDFBF7] px-6 text-center border-t border-[#2D5016]/10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-[#2D5016] mb-10 leading-tight">
            Morar em São Paulo e ter qualidade de vida <br className="hidden md:block"/>
            <span className="italic text-[#4A7C2A]">costuma ser uma escolha impossível.</span>
          </h2>
          <p className="text-lg md:text-xl text-[#2D5016]/70 font-light leading-relaxed mb-6">
            Ou você mora perto do trabalho, do metrô e das escolas, mas abre mão de espaço e verde. Ou você vai para um condomínio fechado longe de tudo e perde duas horas por dia no trânsito.
          </p>
          <p className="text-lg md:text-xl text-[#2D5016]/70 font-light leading-relaxed">
            O Jardim da Hípica resolve esse problema com um terreno que não existe mais em São Paulo.
          </p>
        </motion.div>
      </section>

      {/* SEÇÃO 3 - O PROJETO (FLUXO NATURAL) */}
      <section id="projeto" className="py-32 bg-[#2D5016] text-[#FDFBF7] relative overflow-hidden">
        {/* Padrão de textura natural sutil */}
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiAvPgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIxIiAvPgo8L3N2Zz4=')]"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <Flower2 className="mx-auto text-[#87CEEB] mb-6" size={40} />
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              O que o Jardim da Hípica entrega que <span className="italic text-[#87CEEB]">nenhum outro lançamento em SP entrega</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              { title: "Vista Permanente", desc: "Vista permanente para o verde do Clube Hípico. O clube tem 60 anos e não vai a lugar nenhum." },
              { title: "Baixa Densidade", desc: "50.000m² de terreno para quatro torres. Densidade de condomínio clube, não de torre comercial." },
              { title: "Complexo Aquático", desc: "2.000m² com piscina de raia de 60m para treinar todo dia e piscina privativa por torre." },
              { title: "Esportes a 30s", desc: "Academia de 600m² e quadra de tênis a 30 segundos de distância do elevador." },
              { title: "Concierge CBRE", desc: "A mesma empresa que gere os melhores condomínios corporativos do mundo cuida do seu prédio." },
              { title: "Mobilidade e Verde", desc: "Próximo ao Metrô Adolfo Pinheiro e Morumbi Shopping. Sem abrir mão da cidade para ter qualidade de vida." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#1A300D] p-10 rounded-tl-3xl rounded-br-3xl border border-[#4A7C2A]/30 hover:border-[#87CEEB]/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-[#2D5016] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Check className="text-[#87CEEB]" size={20} />
                </div>
                <h3 className="text-2xl font-serif mb-4 text-[#FDFBF7]">{item.title}</h3>
                <p className="text-[#FDFBF7]/60 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <a href="#contato" className="inline-block bg-[#FDFBF7] text-[#2D5016] px-10 py-4 rounded-tl-2xl rounded-br-2xl uppercase tracking-widest text-sm font-bold transition-all shadow-lg hover:shadow-xl hover:bg-[#87CEEB]">
              Falar com especialista pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO 4 - PLANTAS (GALERIA HORIZONTAL) */}
      <section id="plantas" className="py-24 bg-[#E9E4D4] px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-[#2D5016] mb-4">Plantas para todas as <span className="italic text-[#4A7C2A]">fases da família</span></h2>
            <p className="text-[#2D5016]/70 text-lg max-w-2xl font-light">
              Do casal sem filho ao casal com três filhos. Churrasqueira no terraço em todas as tipologias. Ambientes integrados que aproveitam luz natural e a vista para o verde.
            </p>
          </div>

          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-[#2D5016] scrollbar-track-transparent">
            {[
              { title: "133m²", desc: "3 suítes", img: "/jardimhipica/2 - Landing Page Jardim Hipica.webp" },
              { title: "149m²", desc: "4 dorms. (2 suítes)", img: "/jardimhipica/7 - Landing Page Jardim Hipica.webp" },
              { title: "170m²", desc: "3 suítes", img: "/jardimhipica/1 - Landing Page Jardim Hipica.webp" }
            ].map((planta, index) => (
              <div key={index} className="min-w-[85vw] md:min-w-[600px] snap-center bg-[#FDFBF7] rounded-[2rem] p-6 shadow-sm border border-[#2D5016]/10 group">
                <div className="relative h-[400px] w-full overflow-hidden rounded-xl mb-6">
                  <img 
                    src={planta.img} 
                    alt={`Planta ${planta.title}`} 
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="px-2">
                  <h3 className="text-3xl font-serif text-[#2D5016] mb-2">{planta.title}</h3>
                  <span className="inline-block py-1 px-4 bg-[#2D5016]/5 text-[#4A7C2A] text-sm font-bold tracking-widest uppercase rounded-full">
                    {planta.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#contato" className="inline-block bg-[#2D5016] text-[#FDFBF7] px-10 py-4 rounded-tl-2xl rounded-br-2xl uppercase tracking-widest text-sm font-bold transition-all shadow-lg hover:shadow-xl">
              Receber plantas completas pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO 5 - O CONCEITO: CIDADE E CAMPO */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/jardimhipica/6 - Landing Page Jardim Hipica.webp" 
            alt="Conceito Resort" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#2D5016]/70 mix-blend-multiply"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl mx-auto text-center px-6"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-[#FDFBF7] mb-8 leading-tight">
            Você para de ir para casa de campo no fim de semana. <br className="hidden md:block"/>
            <span className="italic text-[#87CEEB]">Porque a casa de campo está no seu prédio.</span>
          </h2>
          <p className="text-lg md:text-xl text-[#FDFBF7]/90 font-light leading-relaxed mb-6">
            Piscina de raia de 60m para treinar. Academia de 600m² com equipamentos completos. Quadra de tênis e beach tennis. Jardins assinados por Benedito Abbud.
          </p>
          <p className="text-lg md:text-xl text-[#FDFBF7]/90 font-light leading-relaxed">
            Não é promessa de lifestyle. É infraestrutura concreta que muda a sua rotina. A maioria dos moradores que compra um imóvel como esse para de usar clube externo em três meses.
          </p>
        </motion.div>
      </section>

      {/* SEÇÃO 6 - FOTOS DO EMPREENDIMENTO E LAZER */}
      <section id="lazer" className="py-32 bg-[#FDFBF7] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-serif text-[#2D5016] mb-4">
                O tempo flui <span className="italic text-[#4A7C2A]">diferente aqui</span>
              </h2>
              <p className="text-[#8B4513] font-bold tracking-widest uppercase text-sm">Resort Urbano em Santo Amaro</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { leg: "Piscina de raia de 60m com paisagismo ao redor", img: "/jardimhipica/9 - Landing Page Jardim Hipica.webp" },
              { leg: "Campo de areia", img: "/jardimhipica/8 - Landing Page Jardim Hipica.webp" },
              { leg: "Piscina interna", img: "/jardimhipica/5 - Landing Page Jardim Hipica.webp" },
              { leg: "Quadra de tênis", img: "/jardimhipica/3 - Landing Page Jardim Hipica.webp" },
              { leg: "Varanda com vista", img: "/jardimhipica/10 - Landing Page Jardim Hipica.webp" },
              { leg: "Vista aérea do terreno de 50.000m² e a praça pública ao lado", leg2: "", img: "/jardimhipica/12 - Landing Page Jardim Hipica.webp" }
            ].map((foto, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group overflow-hidden aspect-video rounded-[2rem] border border-[#2D5016]/10"
              >
                <img 
                  src={foto.img} 
                  alt={foto.leg} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D5016]/90 via-[#2D5016]/20 to-transparent flex items-end p-8 opacity-90 group-hover:opacity-100 transition-opacity">
                  <span className="text-[#FDFBF7] font-serif text-xl md:text-2xl">{foto.leg} {foto.leg2 || ''}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 7 - LOCALIZAÇÃO E BAIRRO */}
      <section id="localizacao" className="py-24 bg-[#E9E4D4] px-6 border-y border-[#2D5016]/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="flex items-center gap-3 text-[#8B4513] mb-6">
              <MapPin size={24} />
              <span className="text-xs font-bold tracking-widest uppercase">Localização</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-[#2D5016] mb-8 leading-tight">
              A Zona Sul que poucos conhecem. <br className="hidden md:block"/>
              <span className="italic text-[#4A7C2A]">O bairro que todo mundo vai querer morar.</span>
            </h2>
            <p className="text-[#2D5016]/70 text-lg font-light leading-relaxed mb-6">
              Santo Amaro tem metrô, parque, escola internacional, hospital e acesso rápido à Marginal. É um dos poucos bairros de São Paulo onde dá para viver bem sem carro todos os dias.
            </p>
            <p className="text-[#2D5016]/70 text-lg font-light leading-relaxed mb-12">
              O Jardim da Hípica fica no ponto exato onde essa infraestrutura se encontra com um terreno que não existe mais.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-serif text-[#2D5016] mb-1">5 min</div>
                <div className="text-xs text-[#8B4513] uppercase tracking-widest">de carro — Metrô Adolfo Pinheiro</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-[#2D5016] mb-1">8 min</div>
                <div className="text-xs text-[#8B4513] uppercase tracking-widest">de carro — Morumbi Shopping</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-[#2D5016] mb-1">10 min</div>
                <div className="text-xs text-[#8B4513] uppercase tracking-widest">de carro — Marginal Pinheiros</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-[#2D5016] mb-1">12 min</div>
                <div className="text-xs text-[#8B4513] uppercase tracking-widest">de carro — Parque Burle Marx</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 h-[500px] relative rounded-[2rem] overflow-hidden group shadow-lg border border-[#2D5016]/10"
          >
            <img 
              src="/jardimhipica/12 - Landing Page Jardim Hipica.webp" 
              alt="Mapa Santo Amaro" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO 8 - AUTORIDADE E PROVA SOCIAL */}
      <section className="py-24 bg-[#1A300D] px-6 text-[#FDFBF7]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3"
          >
            <div className="w-12 h-12 rounded-full bg-[#FDFBF7] flex items-center justify-center mb-6">
              <Trees className="text-[#1A300D]" size={24} />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">O que torna o Jardim da Hípica um ativo além de um imóvel</h2>
            <p className="text-[#FDFBF7]/70 font-light leading-relaxed">
              A Lavvi vendeu mais de R$ 2 bilhões em 2025. O Jardim da Hípica é o maior projeto da história da empresa. Eles não lançam algo assim para testar o mercado.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-8"
          >
            <div className="bg-[#2D5016] p-8 rounded-tl-2xl rounded-br-2xl">
              <div className="text-4xl font-serif text-[#87CEEB] mb-4">R$ 2,5 Bi</div>
              <p className="text-sm text-[#FDFBF7]/80 font-light leading-relaxed">VGV estimado do projeto. Tamanho que atrai atenção de investidores institucionais, não só compradores finais.</p>
            </div>
            <div className="bg-[#2D5016] p-8 rounded-tl-2xl rounded-br-2xl">
              <div className="text-4xl font-serif text-[#87CEEB] mb-4">50.000m²</div>
              <p className="text-sm text-[#FDFBF7]/80 font-light leading-relaxed">Tamanho do terreno. Impossível de replicar em São Paulo nos próximos anos.</p>
            </div>
            <div className="bg-[#2D5016] p-8 rounded-tl-2xl rounded-br-2xl">
              <div className="text-4xl font-serif text-[#87CEEB] mb-4">10%</div>
              <p className="text-sm text-[#FDFBF7]/80 font-light leading-relaxed">Valorização média do m² na Zona Sul de SP entre 2024 e 2025. Com o metrô consolidado, a tendência é de aceleração.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO 9 - CTA FINAL */}
      <section id="contato" className="py-32 px-6 relative bg-[#E9E4D4]">
        {/* Decoração Floral */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#8B4513]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4A7C2A]/10 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-[#2D5016] mb-6 leading-tight">
              O maior lançamento de São Paulo em 2026 está com <span className="italic text-[#4A7C2A]">condições de pré-lançamento abertas agora.</span>
            </h2>
            <p className="text-[#2D5016]/70 text-lg mb-10 leading-relaxed font-light">
              Receba o book completo com plantas, valores e condições pelo WhatsApp. Atendimento em até 2 horas úteis.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2D5016]/10 flex items-center justify-center">
                  <MapPin className="text-[#8B4513]" size={20} />
                </div>
                <div>
                  <div className="font-bold text-[#2D5016]">Endereço do Stand</div>
                  <div className="text-sm text-[#2D5016]/60">Rua Antônio Bandeira, 129 - Alto da Boa Vista</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:w-1/2 w-full"
          >
            <form 
              onSubmit={handleFormSubmit} 
              className="bg-[#FDFBF7] p-10 rounded-[2rem] shadow-[0_20px_60px_rgba(45,80,22,0.08)] border border-[#2D5016]/5"
            >
              <div className="space-y-6">
                <div className="relative group">
                  <label htmlFor="name" className="block text-xs font-bold tracking-widest uppercase text-[#8B4513] mb-2">Nome Completo</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-[#FDFBF7] border-b-2 border-[#2D5016]/20 px-0 py-3 text-[#2D5016] focus:outline-none focus:border-[#4A7C2A] transition-colors text-lg font-serif"
                    placeholder="Seu nome completo"
                  />
                  {/* Linha animada simulando crescimento */}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#4A7C2A] group-focus-within:w-full transition-all duration-500 ease-out"></span>
                </div>
                
                <div className="relative group pt-4">
                  <label htmlFor="whatsapp" className="block text-xs font-bold tracking-widest uppercase text-[#8B4513] mb-2">Número do WhatsApp</label>
                  <input 
                    type="tel" 
                    id="whatsapp"
                    required
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                    className="w-full bg-[#FDFBF7] border-b-2 border-[#2D5016]/20 px-0 py-3 text-[#2D5016] focus:outline-none focus:border-[#4A7C2A] transition-colors text-lg font-serif"
                    placeholder="(00) 00000-0000"
                  />
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#4A7C2A] group-focus-within:w-full transition-all duration-500 ease-out"></span>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-[#2D5016] text-[#FDFBF7] font-bold uppercase tracking-widest py-5 rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md transition-all shadow-lg hover:shadow-xl mt-8 flex items-center justify-center gap-3 text-sm"
                >
                  <Leaf size={18} />
                  Receber o book completo pelo WhatsApp
                </motion.button>
                <p className="text-center text-xs text-[#2D5016]/50 mt-4">
                  Suas informações não são compartilhadas com terceiros.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* RODAPÉ ORGÂNICO */}
      <footer className="bg-[#1A300D] py-16 px-6 text-[#FDFBF7]/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#2D5016] flex items-center justify-center mb-2">
              <Trees className="text-[#FDFBF7]" size={24} />
            </div>
            <div className="text-xl font-serif text-[#FDFBF7]">Lavvi Incorporadora</div>
          </div>
          <div className="text-xs max-w-md text-center md:text-right font-light leading-relaxed">
            Rua Antônio Bandeira, 129, Alto da Boa Vista, Santo Amaro, São Paulo<br/><br/>
            Material de divulgação. Imagens ilustrativas. Sujeito a alterações conforme memorial de incorporação.
          </div>
        </div>
      </footer>

    </div>
  );
}
