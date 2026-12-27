import {
  BookOpen,
  PlayCircle,
  ShieldAlert,
  Sparkles,
  Swords,
  Users,
  Zap,
} from 'lucide-react';
import { ActionText } from './ActionText';

export function HowToPlayView() {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border-2 border-red-500/50 bg-gradient-to-r from-red-950/80 via-slate-900 to-sky-950/70 p-6 shadow-xl">
        <div className="flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-amber-400" />
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight text-white">
              Guia Rápido — Como Jogar Marvel United
            </h2>
            <p className="text-sm text-slate-300">
              Referência visual de ícones, preparação, turno na Storyline e
              modos especiais.
            </p>
          </div>
        </div>
      </div>

      {/* Iconography Legend */}
      <section className="rounded-2xl border-2 border-amber-500/30 bg-slate-900/80 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-400" />
          <h3 className="font-black uppercase tracking-wide text-white">
            Iconografia Oficial
          </h3>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
            <ActionText text="[Move]" />
            <p className="mt-1.5 text-slate-300">
              Move seu Herói para 1 Local adjacente (sentido horário ou
              anti-horário).
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
            <ActionText text="[Attack]" />
            <p className="mt-1.5 text-slate-300">
              Derrota 1 Bandido ([Thug]) ou causa 1 de dano a um Capanga / Vilão
              vulnerável no seu Local.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
            <ActionText text="[Heroic]" />
            <p className="mt-1.5 text-slate-300">
              Resgata 1 Civil ([Civilian]) ou adiciona 1 ficha à carta de Ameaça
              do seu Local.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
            <ActionText text="[Wild]" />
            <p className="mt-1.5 text-slate-300">
              Coringa: pode ser usado como <ActionText text="[Move]" />,{' '}
              <ActionText text="[Attack]" /> ou <ActionText text="[Heroic]" />.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
            <ActionText text="[Civilian]" /> e <ActionText text="[Thug]" />
            <p className="mt-1.5 text-slate-300">
              Civis e Bandidos nos Locais. Quando resgatados/derrotados, preenchem
              as Missões correspondentes.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
            <ActionText text="[BAM!]" />
            <p className="mt-1.5 text-slate-300">
              Ativa o efeito especial do Vilão e dos Capangas em jogo (geralmente
              causando dano ou Crise).
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs sm:col-span-2">
            <span className="rounded bg-purple-600 px-1.5 py-0.5 text-[10px] font-black uppercase text-white">
              Under Pressure & Overflow
            </span>
            <p className="mt-1.5 text-slate-300">
              <strong>Under Pressure:</strong> após completar 2 Missões, o Vilão
              passa a jogar a cada <strong>2</strong> cartas de Herói (em vez de
              3). <strong>Overflow:</strong> quando um Local não tem mais espaço
              para Civis/Bandidos, ativa o efeito de Excesso do painel do Vilão.
            </p>
          </div>
        </div>
      </section>

      {/* Setup & Turn Flow */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border-2 border-sky-500/30 bg-slate-900/80 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <PlayCircle className="h-5 w-5 text-sky-400" />
            <h3 className="font-black uppercase tracking-wide text-white">
              Preparação da Partida (Setup)
            </h3>
          </div>
          <ol className="space-y-2 text-xs text-slate-300">
            <li>
              <strong className="text-white">1. Círculo de 6 Locais:</strong>{' '}
              use os <strong>6 Locais Temáticos</strong> sugeridos pelo Helper e
              coloque as 6 Ameaças do Vilão (1 por Local) + tokens iniciais.
            </li>
            <li>
              <strong className="text-white">2. Painel & Missões:</strong>{' '}
              ajuste a Vida do Vilão para o nº de jogadores e coloque as 3 Missões
              (*Defeat Thugs*, *Rescue Civilians*, *Clear Threats*).
            </li>
            <li>
              <strong className="text-white">3. Heróis:</strong> cada jogador
              embaralha seu baralho de 12 cartas e compra <strong>3 cartas</strong>{' '}
              iniciais. Todos começam no Local oposto ao do Vilão.
            </li>
            <li>
              <strong className="text-white">4. Início:</strong> o Vilão joga a
              1ª carta de <em>Master Plan</em> na Storyline antes do 1º Herói!
            </li>
          </ol>
        </section>

        <section className="rounded-2xl border-2 border-emerald-500/30 bg-slate-900/80 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-emerald-400" />
            <h3 className="font-black uppercase tracking-wide text-white">
              Turno do Herói & Storyline
            </h3>
          </div>
          <ol className="space-y-2 text-xs text-slate-300">
            <li>
              <strong className="text-white">1. Comprar 1 carta:</strong> (no
              início do turno, ficando com até 4 na mão; se tiver 0 cartas ao
              sofrer dano, é <strong>KO!</strong>).
            </li>
            <li>
              <strong className="text-white">2. Jogar na Storyline:</strong>{' '}
              coloque 1 carta da mão à direita da Storyline e aplique seu Efeito
              Especial (se houver).
            </li>
            <li>
              <strong className="text-white">3. Resolver Ações:</strong> use os
              ícones da <strong>sua carta atual</strong> + os ícones da{' '}
              <strong>carta de Herói imediatamente anterior</strong> na
              Storyline!
            </li>
            <li>
              <strong className="text-white">4. Fim de Turno:</strong> se não
              houver Ameaça no seu Local, você pode usar o efeito do Local.
            </li>
          </ol>
        </section>
      </div>

      {/* Special Modes Summary */}
      <section className="rounded-2xl border-2 border-purple-500/30 bg-slate-900/80 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Users className="h-5 w-5 text-purple-400" />
          <h3 className="font-black uppercase tracking-wide text-white">
            Modos Extras & Expansões (Resumo)
          </h3>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs">
            <h4 className="flex items-center gap-1.5 font-bold text-amber-300">
              <Swords className="h-4 w-4" /> Equipamentos, Pets & Simbiontes
            </h4>
            <p className="mt-1 text-slate-300">
              <strong>Equipamentos:</strong> ficam ao lado do Herói (viram para
              baixo ao usar; alguns têm <em>RECHARGE</em>).{' '}
              <strong>Pets & Simbiontes:</strong> embaralhe as 3 cartas do
              Companion no seu baralho de Herói durante o Setup.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs">
            <h4 className="flex items-center gap-1.5 font-bold text-sky-300">
              <ShieldAlert className="h-4 w-4" /> Team Decks
            </h4>
            <p className="mt-1 text-slate-300">
              Todos os Heróis devem pertencer ao Time (ou usar{' '}
              <em>United Heroes</em>) e removem 1 carta{' '}
              <ActionText text="[Wild][Wild]" />. Ficam 2 cartas do Time no{' '}
              <em>Team Display</em> para qualquer Herói jogar no lugar do seu
              turno normal.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs">
            <h4 className="font-bold text-emerald-300">Commander Solo Mode</h4>
            <p className="mt-1 text-slate-300">
              Jogue com 1 Herói Principal + baralho de <em>Supporting Heroes</em>{' '}
              (2 visíveis no display) + cartas de <em>Battle Plan</em> (consulte
              todas na aba <strong>Campanhas &amp; Modos</strong>).
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs">
            <h4 className="font-bold text-rose-300">
              Super Villain &amp; Team vs Team
            </h4>
            <p className="mt-1 text-slate-300">
              No <em>Super Villain Mode</em>, 1 jogador controla o Vilão com mão
              de Master Plan e cartas <em>Super Villain</em> contra cartas{' '}
              <em>Super Hero</em>. No <em>Team vs Team</em>, duas equipes
              competem pelas próprias Missões e pontos de dano.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
