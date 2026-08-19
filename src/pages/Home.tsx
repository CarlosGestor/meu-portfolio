import { useState } from 'react'
import { useReveal } from '@/hooks/useReveal'
import foto from '@/assets/foto.jpg'
import staffHero from '@/assets/staffsize-hero.jpg'
import staffFunil from '@/assets/staffsize-funil.jpg'
import staffPainel from '@/assets/staffsize-painel.jpg'
import dash1 from '@/assets/dash-1.jpg'
import dash2 from '@/assets/dash-2.jpg'
import fin1 from '@/assets/fin-1.jpg'
import fin2 from '@/assets/fin-2.jpg'
import fin3 from '@/assets/fin-3.jpg'
import fin4 from '@/assets/fin-4.jpg'
import n8n1 from '@/assets/n8n-1.jpg'
import n8n2 from '@/assets/n8n-2.jpg'
import lp1 from '@/assets/lp-1.jpg'
import lp2 from '@/assets/lp-2.jpg'

const WHATSAPP = 'https://wa.me/5562994624831'
const EMAIL = 'mailto:carloseduts14@gmail.com'

const NAV_LINKS = [
  ['#sobre', 'Sobre'],
  ['#trajetoria', 'Trajetória'],
  ['#projetos', 'Projetos'],
  ['#ia', 'Como trabalho com IA'],
] as const

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="h-px w-8 bg-blue-500" />
      <span className="text-blue-400 text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.3em] uppercase">{children}</span>
    </div>
  )
}

function Img({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`rounded-xl border border-white/10 w-full object-cover ${className}`}
    />
  )
}

export default function Home() {
  useReveal()
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <div className="min-h-screen bg-[#04060c] text-slate-200 bg-grid">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[#04060c]/70 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-display font-bold text-lg tracking-tight" onClick={() => setMenuAberto(false)}>
            Carlos<span className="text-blue-500">Tonhá</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            {NAV_LINKS.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-white transition-colors">{label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold px-4 py-2 rounded-full border border-blue-500/40 text-blue-400 hover:bg-blue-500 hover:text-white transition-colors"
            >
              Falar comigo
            </a>
            <button
              type="button"
              aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuAberto}
              onClick={() => setMenuAberto((v) => !v)}
              className="md:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:border-white/30 transition-colors"
            >
              {menuAberto ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="6" y1="18" x2="18" y2="6" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>
        {menuAberto && (
          <nav className="md:hidden border-t border-white/5 bg-[#04060c]/95 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1 text-sm">
              {NAV_LINKS.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuAberto(false)}
                  className="py-3 px-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs tracking-widest text-slate-400 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              GOIÂNIA, GO · 24 ANOS · DISPONÍVEL PARA NOVOS DESAFIOS
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.05] tracking-tight">
              Carlos Eduardo<br />Tonhá
            </h1>
            <p className="font-display text-xl md:text-2xl font-semibold text-gradient mt-5">
              Vibecoding · Automação · IA · Desenvolvimento de Sistemas
            </p>
            <p className="text-slate-400 text-lg leading-relaxed mt-6 max-w-xl">
              Transformo problemas operacionais em soluções digitais usando IA, automação e
              desenvolvimento. Há 5 anos na fronteira entre tecnologia e operação comercial —
              do CRM ao código, do caos ao sistema.
            </p>
            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="#projetos"
                className="px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors glow-blue"
              >
                Ver projetos
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 rounded-full border border-white/15 hover:border-white/40 text-white font-semibold transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={EMAIL}
                className="px-7 py-3.5 rounded-full border border-white/15 hover:border-white/40 text-white font-semibold transition-colors"
              >
                E-mail
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-72 md:w-full max-w-sm">
            <div className="absolute -inset-4 rounded-3xl bg-blue-600/20 blur-3xl" />
            <img
              src={foto}
              alt="Carlos Eduardo Tonhá"
              className="relative rounded-3xl border border-white/10 w-full object-cover aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto reveal">
          <SectionTag>Sobre mim</SectionTag>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                Eu não vim da tecnologia para o problema.<br />
                <span className="text-gradient">Vim do problema para a tecnologia.</span>
              </h2>
              <p className="text-slate-400 leading-relaxed mt-6">
                Atuo há 5 anos na fronteira entre tecnologia e operação comercial. Especialista em
                estratégia de CRM, engenharia de automações e implementação de inteligência
                artificial, conduzo projetos que convertem operações fragmentadas em sistemas
                auditáveis, mensuráveis e escaláveis.
              </p>
              <p className="text-slate-400 leading-relaxed mt-4">
                Minha atuação integra arquitetura de processos, dados e sistemas: diagnóstico da
                operação, desenho de funis, implantação de CRM, automação de fluxos críticos e
                construção de indicadores para decisão executiva. Entre os segmentos atendidos
                estão clínicas médicas, centros de reprodução humana, laboratórios e empresas de
                serviços que precisam escalar com previsibilidade.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 content-start">
              {[
                ['5+', 'anos de operação comercial e CRM'],
                ['4', 'segmentos atendidos: saúde, laboratórios e serviços'],
                ['3', 'frentes de atuação: CRM, automação e desenvolvimento'],
                ['2', 'sites publicados e no ar para clientes da área da saúde'],
              ].map(([n, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="font-display text-4xl font-bold text-white">{n}</div>
                  <div className="text-slate-500 text-sm mt-2 leading-snug">{label}</div>
                </div>
              ))}
              <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="text-xs tracking-widest text-slate-500 uppercase mb-2">Formação</div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Ensino médio completo · Cursos de <span className="text-white font-medium">Excel</span> e{' '}
                  <span className="text-white font-medium">Power BI</span> · Formação contínua e
                  autodidata em CRM, automação, IA e desenvolvimento web.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRAJETÓRIA */}
      <section id="trajetoria" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto reveal">
          <SectionTag>Trajetória</SectionTag>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white max-w-2xl leading-tight">
            Cada etapa nasceu de um problema real de cliente.
          </h2>
          <div className="mt-14 space-y-0">
            {[
              ['01', 'Tráfego pago', 'Comecei gerenciando campanhas. Entregava cliques — mas os clientes reclamavam sempre da mesma coisa: ninguém sabia o que acontecia com o lead depois que ele chegava.'],
              ['02', 'Dados & Power BI', 'A dor era métrica. Fiz cursos de Excel e Power BI para transformar operação em números e devolver visão de negócio para o cliente.'],
              ['03', 'CRM (Kommo)', 'Descobri o CRM e me encantei. Levei um cliente de tráfego a implantar na clínica dele — e fui eu quem implantou, desenhou os funis e treinou a equipe. Gostei mais disso do que de tráfego: era uma demanda recorrente dos meus clientes e pouca gente resolvia bem.'],
              ['04', 'Automação & IA', 'Associei IA e n8n ao CRM para eliminar trabalho manual: triagem, roteamento, follow-up, integrações entre sistemas e dados centralizados.'],
              ['05', 'Desenvolvimento de sistemas', 'Hoje desenvolvo aplicações web completas com desenvolvimento assistido por IA (Claude Code): definição de produto, regras de negócio, frontend, backend, testes e infraestrutura.'],
            ].map(([n, title, text], i) => (
              <div key={n} className="relative grid md:grid-cols-[80px_1fr] gap-6 py-8 border-t border-white/5">
                <div className="font-display text-blue-500/70 font-bold text-xl">{n}</div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{title}</h3>
                  <p className="text-slate-400 leading-relaxed mt-2 max-w-3xl">{text}</p>
                </div>
                {i === 4 && <div className="absolute -bottom-px left-0 h-px w-24 bg-blue-500" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPETÊNCIAS */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto reveal">
          <SectionTag>Competências</SectionTag>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">O que eu uso para resolver problemas.</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-8">
              <h3 className="font-display font-bold text-white text-lg mb-5">Domínio — uso no dia a dia</h3>
              <div className="flex flex-wrap gap-2.5">
                {['Kommo CRM', 'n8n', 'Automação de processos', 'IA aplicada a operações', 'APIs & Webhooks', 'Claude Code', 'Dashboards & BI', 'Implantação & treinamento de equipes', 'Desenho de funis', 'Diagnóstico operacional'].map((s) => (
                  <span key={s} className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-sm font-medium">{s}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <h3 className="font-display font-bold text-white text-lg mb-5">Stack de desenvolvimento — em uso ativo</h3>
              <div className="flex flex-wrap gap-2.5">
                {['React', 'Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'Git', 'Tailwind CSS', 'Vite'].map((s) => (
                  <span key={s} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium">{s}</span>
                ))}
              </div>
              <p className="text-slate-500 text-sm mt-6 leading-relaxed">
                Sem fingir especialidade em tudo: minha base é operação, CRM e automação. O
                desenvolvimento de software é a evolução natural — com IA como multiplicador de
                produtividade em todo o ciclo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="reveal">
            <SectionTag>Projetos</SectionTag>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white max-w-2xl leading-tight">
              Provas de entrega, não promessas.
            </h2>
          </div>

          {/* Staffsize */}
          <article className="mt-16 reveal">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <h3 className="font-display text-2xl font-bold text-white">Staffsize</h3>
              <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 border border-blue-500/30 rounded-full px-3 py-1">Projeto próprio · Em desenvolvimento</span>
            </div>
            <p className="text-slate-400 leading-relaxed mt-3 max-w-3xl">
              Site e identidade da minha operação de consultoria em CRM, automação e IA.
              Conceito, copy, design e desenvolvimento — página completa com narrativa de
              metodologia, diagnóstico, funil e painel de indicadores.
            </p>
            <div className="grid gap-4 mt-6">
              <Img src={staffHero} alt="Staffsize — hero" />
              <div className="grid md:grid-cols-2 gap-4">
                <Img src={staffFunil} alt="Staffsize — funil estratégico" />
                <Img src={staffPainel} alt="Staffsize — painel de indicadores" />
              </div>
            </div>
          </article>

          {/* Dashboards */}
          <article className="mt-20 reveal">
            <h3 className="font-display text-2xl font-bold text-white">Dashboards operacionais</h3>
            <p className="text-slate-400 leading-relaxed mt-3 max-w-3xl">
              Painéis de indicadores conectados ao CRM: faturamento, ticket médio, taxa de
              conversão, funil comercial, origem dos leads e performance da equipe — atualizados
              em tempo real para decisão executiva.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <Img src={dash1} alt="Dashboard — visão geral" />
              <Img src={dash2} alt="Dashboard — funil comercial" />
            </div>
          </article>

          {/* n8n */}
          <article className="mt-20 reveal">
            <h3 className="font-display text-2xl font-bold text-white">Automações & integrações — n8n</h3>
            <p className="text-slate-400 leading-relaxed mt-3 max-w-3xl">
              Workflows em produção conectando CRM, APIs, webhooks, planilhas e IA: triagem de
              leads, roteamento entre funis, follow-up automático, tratamento de dados e
              atualização de registros sem intervenção manual. O "macarrão tecnológico" abaixo
              roda de verdade, todos os dias.
            </p>
            <div className="grid gap-4 mt-6">
              <Img src={n8n1} alt="Workflow n8n — visão geral" />
              <Img src={n8n2} alt="Workflow n8n — execuções" />
            </div>
          </article>

          {/* App finanças */}
          <article className="mt-20 reveal">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <h3 className="font-display text-2xl font-bold text-white">Minhas Finanças</h3>
              <span className="text-xs font-semibold tracking-widest uppercase text-slate-400 border border-white/15 rounded-full px-3 py-1">App web · Projeto próprio</span>
            </div>
            <p className="text-slate-400 leading-relaxed mt-3 max-w-3xl">
              Aplicativo de controle financeiro pessoal: lançamentos por categoria, cartão e
              entradas extras, sobra do mês, investimentos com juros compostos (CDI), histórico
              anual e backup com exportação/importação. Do problema pessoal ao produto
              funcionando no celular.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <Img src={fin1} alt="App — resumo do mês" />
              <Img src={fin2} alt="App — novo lançamento" />
              <Img src={fin3} alt="App — investimentos" />
              <Img src={fin4} alt="App — histórico" />
            </div>
          </article>

          {/* Sites clientes */}
          <article className="mt-20 reveal">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <h3 className="font-display text-2xl font-bold text-white">Sites institucionais — área da saúde</h3>
              <span className="text-xs font-semibold tracking-widest uppercase text-slate-400 border border-white/15 rounded-full px-3 py-1">2 projetos publicados</span>
            </div>
            <p className="text-slate-400 leading-relaxed mt-3 max-w-3xl">
              Duas páginas completas para profissionais da área da saúde: conceito,
              interface, desenvolvimento, responsividade e publicação. Ambas estão no ar —
              os links abaixo abrem os sites em produção.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              {[
                { src: lp1, label: 'LP — Clínica de reprodução humana', url: 'https://www.drazelmabernardes.com.br' },
                { src: lp2, label: 'LP — Cirurgião plástico', url: 'https://www.drgustavomachado.com.br/Seumomentoagora' },
              ].map(({ src, label, url }) => (
                <figure key={label}>
                  <div className="lp-frame rounded-2xl border border-white/10 bg-white/[0.02]">
                    <div className="flex items-center gap-1.5 px-4 h-9 border-b border-white/5 bg-white/[0.03] relative z-10">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    </div>
                    <img src={src} alt={label} loading="lazy" className="w-full" />
                    <span className="lp-hint text-[11px] tracking-widest uppercase text-slate-300 bg-black/60 backdrop-blur px-3 py-1.5 rounded-full border border-white/10">
                      Toque ou passe o mouse para rolar
                    </span>
                  </div>
                  <figcaption className="flex items-center justify-center gap-3 mt-3">
                    <span className="text-slate-500 text-sm">{label}</span>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Visitar site
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7" />
                        <path d="M8 7h9v9" />
                      </svg>
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>

          {/* Kommo */}
          <article className="mt-20 reveal">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
              <h3 className="font-display text-2xl font-bold text-white">CRM Kommo — implantação & operação</h3>
              <p className="text-slate-400 leading-relaxed mt-3 max-w-3xl">
                Há 5 anos implantando e operando Kommo CRM em empresas de serviços e saúde.
                Sem expor dados de clientes, o escopo típico inclui:
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
                {['Diagnóstico da operação e desenho de funis', 'Pipelines, etapas e cartões de lead sob medida', 'Estrutura de departamentos e permissões', 'Sistemas de follow-up e réguas de cobrança', 'Integrações com automações e IA', 'Treinamento de equipe e disciplina de processo'].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span className="text-slate-300 text-sm leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* COMO TRABALHO COM IA */}
      <section id="ia" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto reveal">
          <SectionTag>Como eu trabalho com IA</SectionTag>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-white max-w-3xl leading-tight">
            IA não substitui meu raciocínio. <span className="text-gradient">Ela aumenta minha capacidade de execução.</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12 mt-10">
            <p className="text-slate-400 leading-relaxed text-lg">
              Meu processo começa entendendo o problema e definindo o comportamento esperado da
              solução. A partir disso, uso ferramentas como Claude Code para acelerar
              implementação, análise de código, debugging e testes — de forma iterativa. Meu foco
              não é apenas gerar código: é fazer a solução funcionar para o usuário e para o
              negócio.
            </p>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <div className="text-xs tracking-widest text-slate-500 uppercase mb-5">Meu ciclo de trabalho</div>
              <div className="flex flex-wrap items-center gap-2">
                {['Problema', 'Requisitos', 'IA', 'Implementação', 'Testes', 'Validação', 'Refinamento'].map((step, i, arr) => (
                  <span key={step} className="flex items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-sm font-medium">{step}</span>
                    {i < arr.length - 1 && <span className="text-slate-600">→</span>}
                  </span>
                ))}
              </div>
              <p className="text-slate-500 text-sm mt-6 leading-relaxed">
                A pergunta certa não é "ele usa IA?" — é "ele sabe conduzir a IA?". Este
                portfólio inteiro é a resposta: estruturei o produto, organizei os projetos e
                desenvolvi esta apresentação com o mesmo processo que levo para cada cliente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto reveal">
          <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-b from-blue-500/[0.08] to-transparent p-10 md:p-16 text-center">
            <SectionTag>Contato</SectionTag>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-white leading-tight">
              Tem um problema operacional?<br />Eu transformo em sistema.
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors glow-blue">
                WhatsApp · (62) 99462-4831
              </a>
              <a href={EMAIL} className="px-8 py-4 rounded-full border border-white/15 hover:border-white/40 text-white font-semibold transition-colors">
                carloseduts14@gmail.com
              </a>
            </div>
            <p className="text-slate-500 text-sm mt-8">Goiânia, GO · Atendimento remoto para todo o Brasil</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <span className="font-display font-bold text-slate-300">Carlos<span className="text-blue-500">Tonhá</span></span>
          <span>© 2026 Carlos Eduardo Tonhá · Portfólio desenvolvido com React, TypeScript e IA.</span>
        </div>
      </footer>
    </div>
  )
}
