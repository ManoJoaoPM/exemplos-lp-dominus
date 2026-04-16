import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Target } from 'lucide-react';

const projects = [
  {
    id: 'sublime-batel',
    title: 'Sublime Batel',
    tag: 'Lançamento de Luxo',
    description: 'Landing page de altíssimo padrão, dark mode, focada em exclusividade e escassez.',
    image: '/capa-lp/capa-lp-sublime.png',
    link: '/lp-sublime-batel',
    accent: 'from-amber-500/20 to-amber-900/20',
    border: 'group-hover:border-amber-500/50',
    textAccent: 'text-amber-400'
  },
  {
    id: 'riio',
    title: 'RIIO by Piero Lissoni',
    tag: 'Frente Mar / Design',
    description: 'Design litorâneo, claro e elegante. Focado na assinatura do arquiteto e na vista para o mar.',
    image: '/capa-lp/capa-lp-riio.png',
    link: '/lp-riio',
    accent: 'from-blue-500/20 to-blue-900/20',
    border: 'group-hover:border-blue-500/50',
    textAccent: 'text-blue-400'
  },
  {
    id: 'jardim-hipica',
    title: 'Jardim da Hípica',
    tag: 'Resort Urbano / Verde',
    description: 'Tons terrosos e verdes, focada em natureza, espaços abertos e conceito de clube em SP.',
    image: '/capa-lp/capa-lp-jardim-hipica.png',
    link: '/lp-jardim-hipica',
    accent: 'from-emerald-500/20 to-emerald-900/20',
    border: 'group-hover:border-emerald-500/50',
    textAccent: 'text-emerald-400'
  }
];

export default function Home() {
  useEffect(() => {
    document.title = 'Dominus | Assessoria de Marketing Imobiliário';
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'Sistema de crescimento focado em volume, dados e posicionamento para sua imobiliária ser a mais lembrada.');
  }, []);

  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-white/20">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-neutral-800/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-neutral-800/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-24 flex flex-col items-center">
        
        {/* Header / Logo */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex justify-center mb-16 md:mb-12"
        >
          <img 
            src="/logo-institucional-white.png" 
            alt="Dominus Logo" 
            className="h-12 md:h-16 object-contain"
          />
        </motion.div>

        {/* Hero Section */}
        <div className="max-w-4xl text-center mb-24">
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]"
          >
            Está na hora da sua imobiliária ser a <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-500">mais lembrada.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-zinc-400 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Nós não entregamos apenas conteúdo. Entregamos um sistema de crescimento focado em volume, dados e posicionamento. Explore nossos exemplos de páginas de alta conversão.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium">
              <Target className="w-4 h-4" />
              Análise de Concorrentes
            </div>
            <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              Diretório de Conteúdo
            </div>
            <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium">
              <TrendingUp className="w-4 h-4" />
              Acompanhamento de Vendas
            </div>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 + index * 0.1, ease: "easeOut" }}
            >
              <Link 
                to={project.link}
                className={`group relative flex flex-col h-full rounded-2xl bg-zinc-900/40 border border-zinc-800/50 overflow-hidden transition-all duration-500 hover:-translate-y-2 ${project.border} backdrop-blur-sm`}
              >
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-b ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0`} />
                
                {/* Image Preview */}
                <div className="relative z-10 w-full h-64 overflow-hidden border-b border-zinc-800/50">
                  <div className="absolute inset-0 bg-zinc-900 animate-pulse" /> {/* Loading placeholder */}
                  <img 
                    src={project.image} 
                    alt={`Preview de ${project.title}`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1 relative z-10"
                    loading="lazy"
                  />
                  {/* Overlay shadow for text readability if needed, but here image is separate */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent opacity-80 z-20" />
                  
                  {/* Floating Tag */}
                  <div className="absolute bottom-4 left-4 z-30">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-zinc-950/80 backdrop-blur-md border border-zinc-800 ${project.textAccent}`}>
                      {project.tag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-6 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold text-zinc-100 mb-3 group-hover:text-white transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-8 flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center text-sm font-semibold text-zinc-300 group-hover:text-white transition-colors mt-auto">
                    Explorar projeto
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-24 pt-8 border-t border-zinc-800/50 w-full text-center text-zinc-500 text-sm"
        >
          <p>© {new Date().getFullYear()} Dominus. Todos os direitos reservados.</p>
        </motion.div>

      </div>
    </div>
  );
}
