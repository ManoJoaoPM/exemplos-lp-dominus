import React, { useState, useEffect } from 'react';
import { ArrowRight, MapPin, Check, ChevronRight, Menu, X, Building2, Trees, ShieldCheck, Car } from 'lucide-react';

export default function LpSublimeBatel() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', whatsapp: '' });

  useEffect(() => {
    // Título da aba (browser tab)
    document.title = 'Sublime Batel | Lançamento Exclusivo Bouw em Curitiba';
    
    // Atualiza ou cria a meta tag de description (SEO)
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content', 
      'O Sublime é o novo lançamento de luxo da Bouw no Batel, Curitiba. Apartamentos de 243m² a 849m² com elevador privativo, piso aquecido e automação completa. Apenas 16 unidades exclusivas.'
    );

    // Opcional: Atualiza a Open Graph title e description para redes sociais
    const setOgTag = (property: string, content: string) => {
      let metaOg = document.querySelector(`meta[property="${property}"]`);
      if (!metaOg) {
        metaOg = document.createElement('meta');
        metaOg.setAttribute('property', property);
        document.head.appendChild(metaOg);
      }
      metaOg.setAttribute('content', content);
    };

    setOgTag('og:title', 'Sublime Batel | Lançamento Exclusivo em Curitiba');
    setOgTag('og:description', 'Apartamentos de luxo de 243m² a 849m² no Batel. Elevador privativo e infraestrutura completa. Agende sua apresentação.');
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Lead capturado:', formData);
    alert('Obrigado! Um especialista entrará em contato pelo WhatsApp em até 2 horas úteis.');
    setFormData({ name: '', whatsapp: '' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-amber-700 selection:text-white">
      
      {/* HEADER FIXO */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-widest uppercase text-white">
            SUBLIME
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-zinc-300">
            <a href="#projeto" className="hover:text-amber-500 transition-colors">O Projeto</a>
            <a href="#plantas" className="hover:text-amber-500 transition-colors">Plantas</a>
            <a href="#lazer" className="hover:text-amber-500 transition-colors">Lazer</a>
            <a href="#localizacao" className="hover:text-amber-500 transition-colors">Localização</a>
            <a 
              href="#contato" 
              className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-sm transition-all"
            >
              Falar com Especialista
            </a>
          </nav>

          <button 
            className="md:hidden text-zinc-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MENU MOBILE */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-zinc-950 pt-20 px-6">
          <div className="flex flex-col gap-6 text-lg mt-8">
            <a href="#projeto" onClick={() => setIsMenuOpen(false)} className="border-b border-zinc-800 pb-4">O Projeto</a>
            <a href="#plantas" onClick={() => setIsMenuOpen(false)} className="border-b border-zinc-800 pb-4">Plantas</a>
            <a href="#lazer" onClick={() => setIsMenuOpen(false)} className="border-b border-zinc-800 pb-4">Lazer</a>
            <a href="#localizacao" onClick={() => setIsMenuOpen(false)} className="border-b border-zinc-800 pb-4">Localização</a>
            <a href="#contato" onClick={() => setIsMenuOpen(false)} className="bg-amber-600 text-center text-white px-5 py-4 rounded-sm mt-4">
              Falar com Especialista
            </a>
          </div>
        </div>
      )}

      {/* SEÇÃO 1 - HERO */}
      <section className="relative h-[90vh] flex items-end pb-20 pt-32">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury+modern+residential+building+facade+night+lighting+tall+trees+dark+overlay+photorealistic&image_size=landscape_16_9" 
            alt="Fachada Sublime Batel" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <span className="inline-block py-1 px-3 border border-amber-600/30 text-amber-500 text-xs font-bold tracking-widest uppercase mb-6 rounded-sm">
            LANÇAMENTO — BATEL, CURITIBA
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight max-w-4xl">
            16 unidades. Uma torre.<br />
            <span className="font-bold">Sem repetição.</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mb-10 font-light leading-relaxed">
            O Sublime é o novo lançamento da Bouw no Batel. Apartamentos de 243m² a 849m² com elevador privativo, automação completa e piso aquecido. A poucos passos da Praça da Espanha e do Pátio Batel.
          </p>
          <a 
            href="#contato" 
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-sm text-sm md:text-base font-semibold uppercase tracking-wider transition-all"
          >
            Ver plantas e condições agora
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* SEÇÃO 2 - ÂNCORA EMOCIONAL */}
      <section className="py-24 md:py-32 bg-zinc-950 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl md:text-3xl text-white font-light leading-relaxed mb-8">
            O Batel tem dezenas de lançamentos de luxo. A maioria entrega o mesmo produto com nomes diferentes.
          </p>
          <p className="text-lg md:text-xl text-zinc-400 font-light leading-relaxed mb-8">
            Lobbies parecidos. Plantas parecidas. Promessas parecidas. E no final, você divide o elevador com 40 famílias que fizeram a mesma escolha.
          </p>
          <p className="text-lg md:text-xl text-zinc-400 font-light leading-relaxed">
            <span className="font-medium text-white">O Sublime foi construído para ser a exceção.</span> 16 unidades. Elevador que é só seu. Um projeto que, quando esgotar, não vai ter continuação.
          </p>
        </div>
      </section>

      {/* SEÇÃO 3 - O PROJETO */}
      <section id="projeto" className="py-0 bg-zinc-900 flex flex-col md:flex-row min-h-[80vh]">
        <div className="w-full md:w-1/2 h-[50vh] md:h-auto relative">
          <img 
            src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury+residential+lobby+entrance+premium+materials+marble+dark+wood+elegant+lighting+photorealistic&image_size=portrait_4_3" 
            alt="Lobby Sublime" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="w-full md:w-1/2 p-10 md:p-20 flex flex-col justify-center">
          <h2 className="text-3xl md:text-5xl font-light mb-12 leading-tight">
            O que torna o Sublime diferente de <span className="font-bold text-amber-500">qualquer outro lançamento</span> no Batel
          </h2>
          
          <ul className="space-y-6 mb-12">
            {[
              'Elevador privativo com biometria. Você não divide com ninguém. O elevador abre direto no seu andar.',
              'Piso aquecido em todos os banheiros e toalheiros elétricos em todas as suítes. Conforto térmico que a maioria oferece como opcional, aqui é padrão.',
              'Ar condicionado VRF em todo o apartamento. Sistema de climatização de nível hoteleiro.',
              'Automação residencial completa desde a entrega. Iluminação, climatização e segurança controlados pelo celular.',
              'Guarita blindada com portaria exclusiva para 16 famílias. O porteiro conhece cada morador pelo nome.',
              'SPA, academia com crossfit, quadra poliesportiva, salão de festas, brinquedoteca, pet place e coworking. Infraestrutura completa sem dividir com 200 vizinhos.'
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-4">
                <Check className="text-amber-500 mt-1 shrink-0" size={20} />
                <span className="text-zinc-300 text-base font-light leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          
          <a href="#contato" className="inline-flex items-center text-amber-500 font-medium uppercase tracking-wider hover:text-amber-400 transition-colors">
            Falar com especialista pelo WhatsApp <ChevronRight size={20} className="ml-1" />
          </a>
        </div>
      </section>

      {/* SEÇÃO 4 - PLANTAS (GALERIA HORIZONTAL) */}
      <section id="plantas" className="py-24 bg-zinc-950 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-light mb-4">Cada unidade tem uma <span className="font-bold">personalidade diferente</span></h2>
            <p className="text-zinc-400 text-lg max-w-2xl font-light">
              Sem planta repetida no edifício. Cada tipologia foi pensada para um perfil específico de morador, não para maximizar unidades por pavimento.
            </p>
          </div>

          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
            {[
              {
                title: "Tipo Frente Francisco Rocha",
                desc: "243m² privativa | 3 suítes | 3 vagas",
                img: "/riiobypiero/2 - Landing Page Riio by Piero.webp"
              },
              {
                title: "Tipo Frente Bosque Gomm",
                desc: "315m² privativa | 4 suítes | 4 vagas",
                img: "/riiobypiero/1 - Landing Page Riio by Piero.webp"
              },
              {
                title: "Cobertura com Piscina",
                desc: "522m² total | 4 suítes | 4 vagas",
                img: "/riiobypiero/3 - Landing Page Riio by Piero.webp"
              },
              {
                title: "Garden Duplex",
                desc: "849m² total | 5 suítes | 5 vagas",
                img: "/riiobypiero/4 - Landing Page Riio by Piero.webp"
              }
            ].map((planta, index) => (
              <div key={index} className="min-w-[85vw] md:min-w-[600px] snap-center bg-zinc-900 border border-zinc-800 rounded-sm p-4 group">
                <div className="relative h-[400px] w-full overflow-hidden bg-zinc-950 mb-6 flex items-center justify-center">
                  <img 
                    src={planta.img} 
                    alt={planta.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="px-2">
                  <h3 className="text-2xl font-bold text-white mb-2">{planta.title}</h3>
                  <span className="inline-block py-1 px-3 bg-zinc-950 border border-zinc-800 text-amber-500 text-sm font-medium tracking-wide rounded-sm">
                    {planta.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#contato" className="inline-block border border-amber-600 text-amber-500 hover:bg-amber-600 hover:text-white px-8 py-4 rounded-sm uppercase tracking-wider font-semibold transition-all">
              Receber plantas completas pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO 5 - O DIFERENCIAL (IMAGEM LARGA) */}
      <section className="relative h-[60vh] flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury+private+elevator+hall+silent+sophisticated+dark+marble+minimalist+photorealistic&image_size=landscape_16_9" 
            alt="Elevador Privativo" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-zinc-950/80"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-light mb-8 leading-tight">
            Em um prédio convencional, você divide o espaço. <span className="font-bold">No Sublime, você é o espaço.</span>
          </h2>
          <p className="text-xl text-zinc-300 font-light leading-relaxed mb-6">
            16 famílias no total. Isso significa menos de duas por andar em média. Nenhuma fila no elevador. Nenhum barulho de corredor. Nenhum desconhecido no spa.
          </p>
          <p className="text-xl text-zinc-300 font-light leading-relaxed">
            Quem já morou em condomínio grande sabe o que está comprando quando escolhe algo assim. Quem ainda não morou vai entender na primeira semana.
          </p>
        </div>
      </section>

      {/* SEÇÃO 6 - FOTOS (LAZER) */}
      <section id="lazer" className="py-24 bg-zinc-900 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-light mb-16 text-center">Espaços pensados para <span className="font-bold">poucos</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative group overflow-hidden aspect-video">
              <img src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury+spa+and+wellness+area+indoor+pool+warm+lighting+photorealistic&image_size=landscape_16_9" alt="SPA" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                <span className="text-lg font-medium tracking-wide">SPA e área wellness com acabamento em materiais nobres</span>
              </div>
            </div>
            <div className="relative group overflow-hidden aspect-video">
              <img src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury+modern+gym+crossfit+dark+theme+high+end+equipment+photorealistic&image_size=landscape_16_9" alt="Academia" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                <span className="text-lg font-medium tracking-wide">Academia interna com espaço crossfit equipado</span>
              </div>
            </div>
            <div className="relative group overflow-hidden aspect-video">
              <img src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury+apartment+garden+duplex+private+outdoor+space+landscaping+photorealistic&image_size=landscape_16_9" alt="Garden" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                <span className="text-lg font-medium tracking-wide">Garden Duplex com terreno privativo de 347m²</span>
              </div>
            </div>
            <div className="relative group overflow-hidden aspect-video">
              <img src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury+penthouse+private+pool+night+view+city+lights+photorealistic&image_size=landscape_16_9" alt="Cobertura" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                <span className="text-lg font-medium tracking-wide">Cobertura com piscina privativa e vista para o Bosque Gomm</span>
              </div>
            </div>
            <div className="relative group overflow-hidden aspect-video">
              <img src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=aerial+view+luxury+neighborhood+city+parks+night+photorealistic&image_size=landscape_16_9" alt="Aérea" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                <span className="text-lg font-medium tracking-wide">Vista aérea do Batel com a Praça da Espanha e o Bosque Gomm</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 7 - LOCALIZAÇÃO */}
      <section id="localizacao" className="py-24 bg-zinc-950 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <div className="flex items-center gap-3 text-amber-500 mb-6">
              <MapPin size={24} />
              <span className="text-sm font-bold tracking-widest uppercase">Localização</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-light mb-8">
              O endereço <span className="font-bold">mais preciso do Batel</span>
            </h2>
            <p className="text-zinc-400 text-lg font-light leading-relaxed mb-12">
              A Rua Francisco Rocha fica no Batel Soho, o trecho do bairro onde estão a Praça da Espanha, o Bosque Gomm e os melhores restaurantes de Curitiba. Não é o Batel de passagem. É o Batel onde as pessoas escolhem estar.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-2xl font-light text-white mb-1">3 min</div>
                <div className="text-sm text-zinc-500 uppercase tracking-wide">a pé — Praça da Espanha</div>
              </div>
              <div>
                <div className="text-2xl font-light text-white mb-1">5 min</div>
                <div className="text-sm text-zinc-500 uppercase tracking-wide">a pé — Pátio Batel</div>
              </div>
              <div>
                <div className="text-2xl font-light text-white mb-1">4 min</div>
                <div className="text-sm text-zinc-500 uppercase tracking-wide">a pé — Bosque Gomm</div>
              </div>
              <div>
                <div className="text-2xl font-light text-white mb-1">7 min</div>
                <div className="text-sm text-zinc-500 uppercase tracking-wide">a pé — Shopping Novo Batel</div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 bg-zinc-900 rounded-sm overflow-hidden h-[500px]">
            {/* Mapa Placeholder */}
            <img 
              src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=aerial+view+curitiba+batel+neighborhood+parks+upscale+urban+photorealistic&image_size=landscape_4_3" 
              alt="Mapa Batel" 
              className="w-full h-full object-cover opacity-80"
            />
          </div>
        </div>
      </section>

      {/* SEÇÃO 8 - AUTORIDADE */}
      <section className="py-24 bg-zinc-900 px-6 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">16 unidades não têm segunda rodada</h2>
            <p className="text-zinc-400 font-light leading-relaxed">
              A Bouw atua no mercado de luxo de Curitiba desde 1996. Cada projeto é único. O Sublime não é exceção.
            </p>
          </div>
          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="border-l border-amber-600/30 pl-6">
              <div className="text-4xl font-light text-white mb-2">15,1%</div>
              <p className="text-sm text-zinc-500 font-light leading-relaxed mt-4">Valorização real do m² em Curitiba em 2025. O Batel lidera em valor absoluto no Sul do Brasil.</p>
            </div>
            <div className="border-l border-amber-600/30 pl-6">
              <div className="text-3xl md:text-4xl font-light text-white mb-2">R$ 19.2M</div>
              <p className="text-sm text-zinc-500 font-light leading-relaxed mt-4">Valor do Garden Duplex de 849m². Referência de teto do mercado de luxo em Curitiba.</p>
            </div>
            <div className="border-l border-amber-600/30 pl-6">
              <div className="text-4xl font-light text-white mb-2">16</div>
              <div className="text-sm text-amber-500 uppercase tracking-wide mb-3">Unidades</div>
              <p className="text-sm text-zinc-500 font-light leading-relaxed">Quando vender, acabou. Não há segunda fase, segundo bloco ou nova torre.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 9 - TIPOLOGIAS DISPONÍVEIS */}
      <section className="py-24 bg-zinc-950 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-sm hover:border-amber-500/50 transition-colors">
              <h3 className="text-2xl font-bold mb-2">Tipo Frente Francisco Rocha</h3>
              <p className="text-amber-500 mb-6 font-medium">243m² privativa | 3 suítes | 3 vagas</p>
              <p className="text-zinc-400 font-light">Vista para a rua mais nobre do Batel Soho.</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-sm hover:border-amber-500/50 transition-colors">
              <h3 className="text-2xl font-bold mb-2">Tipo Frente Bosque Gomm</h3>
              <p className="text-amber-500 mb-6 font-medium">315m² privativa | 4 suítes | 4 vagas</p>
              <p className="text-zinc-400 font-light">Vista permanente para o verde do Bosque Gomm.</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-sm hover:border-amber-500/50 transition-colors">
              <h3 className="text-2xl font-bold mb-2">Cobertura Vista Bosque</h3>
              <p className="text-amber-500 mb-6 font-medium">522m² total | 4 suítes | 4 vagas | piscina privativa</p>
              <p className="text-zinc-400 font-light">A única cobertura com piscina e vista panorâmica para o Bosque Gomm.</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-sm hover:border-amber-500/50 transition-colors">
              <h3 className="text-2xl font-bold mb-2">Garden Duplex</h3>
              <p className="text-amber-500 mb-6 font-medium">849m² total | 5 suítes | 5 vagas | terreno privativo de 347m²</p>
              <p className="text-zinc-400 font-light">O único apartamento do Batel que vive como uma casa.</p>
            </div>
          </div>
          <div className="text-center mt-12">
            <a href="#contato" className="inline-block border border-amber-600 text-amber-500 hover:bg-amber-600 hover:text-white px-8 py-4 rounded-sm uppercase tracking-wider font-semibold transition-all">
              Quero entender qual tipologia faz sentido para mim
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO 10 - CTA FINAL (FORMULÁRIO) */}
      <section id="contato" className="relative py-32 px-6 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=dark+elegant+city+skyline+night+blur+bokeh+luxury+background&image_size=landscape_16_9" 
            alt="Background CTA" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-zinc-950/90"></div>
        </div>

        <div className="relative z-10 max-w-xl w-full bg-zinc-900/80 backdrop-blur-lg p-10 md:p-12 border border-zinc-800 rounded-sm shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-light mb-4">
              Stand fechado. <span className="font-bold">Apresentação apenas com agendamento prévio.</span>
            </h2>
            <p className="text-zinc-400 font-light text-sm">
              Receba o book completo com plantas, tipologias e condições de lançamento pelo WhatsApp. Atendimento exclusivo em até 2 horas úteis.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Nome Completo</label>
              <input 
                type="text" 
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label htmlFor="whatsapp" className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Número do WhatsApp</label>
              <input 
                type="tel" 
                id="whatsapp"
                required
                value={formData.whatsapp}
                onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                placeholder="(00) 00000-0000"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold uppercase tracking-wider py-4 rounded-sm transition-colors mt-4"
            >
              Agendar apresentação pelo WhatsApp
            </button>
            <p className="text-center text-xs text-zinc-600 mt-4 flex items-center justify-center gap-2">
              <ShieldCheck size={14} /> Suas informações não são compartilhadas com terceiros.
            </p>
          </form>
        </div>
      </section>

      {/* SEÇÃO 11 - RODAPÉ */}
      <footer className="bg-black py-12 px-6 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="text-xl font-bold tracking-widest uppercase text-white">Construtora Bouw</div>
            <p className="text-zinc-500 text-sm text-center md:text-left">
              Rua Francisco Rocha, 429, Batel, Curitiba, Paraná<br />
              (41) 99796-1440
            </p>
          </div>
          <div className="text-zinc-600 text-xs max-w-md text-center md:text-right">
            Material de divulgação. Imagens ilustrativas. Sujeito a alterações conforme memorial de incorporação.
          </div>
        </div>
      </footer>

    </div>
  );
}
