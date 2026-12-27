import {
  ArrowRight,
  Sparkles,
  Star,
  Swords,
  UserCheck,
  UserX,
  Zap,
} from 'lucide-react';
import { ThemeTag } from '../types/marvel';

interface ActionTextProps {
  text: string;
}

const TOKEN_REGEX =
  /(\[Attack\]|\[Heroic\]|\[Move\]|\[Wild\]|\[Civilian\]|\[Thug\]|\[BAM!\])/g;

function renderToken(token: string, index: number) {
  switch (token) {
    case '[Attack]':
      return (
        <span
          key={index}
          title="Attack"
          className="mx-0.5 inline-flex items-center gap-0.5 rounded bg-red-600 px-1.5 py-0.5 align-middle text-[10px] font-black uppercase text-white shadow-sm"
        >
          <Swords className="h-3 w-3" />
          ATK
        </span>
      );
    case '[Heroic]':
      return (
        <span
          key={index}
          title="Heroic"
          className="mx-0.5 inline-flex items-center gap-0.5 rounded bg-amber-400 px-1.5 py-0.5 align-middle text-[10px] font-black uppercase text-slate-950 shadow-sm"
        >
          <Star className="h-3 w-3 fill-slate-950" />
          HERO
        </span>
      );
    case '[Move]':
      return (
        <span
          key={index}
          title="Move"
          className="mx-0.5 inline-flex items-center gap-0.5 rounded bg-emerald-500 px-1.5 py-0.5 align-middle text-[10px] font-black uppercase text-slate-950 shadow-sm"
        >
          <ArrowRight className="h-3 w-3 stroke-[3]" />
          MOV
        </span>
      );
    case '[Wild]':
      return (
        <span
          key={index}
          title="Wild"
          className="mx-0.5 inline-flex items-center gap-0.5 rounded bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400 px-1.5 py-0.5 align-middle text-[10px] font-black uppercase text-slate-950 shadow-sm"
        >
          <Sparkles className="h-3 w-3" />
          WILD
        </span>
      );
    case '[Civilian]':
      return (
        <span
          key={index}
          title="Civilian"
          className="mx-0.5 inline-flex items-center gap-0.5 rounded bg-sky-500 px-1.5 py-0.5 align-middle text-[10px] font-black uppercase text-white shadow-sm"
        >
          <UserCheck className="h-3 w-3" />
          CIV
        </span>
      );
    case '[Thug]':
      return (
        <span
          key={index}
          title="Thug"
          className="mx-0.5 inline-flex items-center gap-0.5 rounded bg-rose-700 px-1.5 py-0.5 align-middle text-[10px] font-black uppercase text-white shadow-sm"
        >
          <UserX className="h-3 w-3" />
          THUG
        </span>
      );
    case '[BAM!]':
      return (
        <span
          key={index}
          title="BAM!"
          className="mx-0.5 inline-flex items-center gap-0.5 rounded border border-amber-300 bg-red-600 px-1.5 py-0.5 align-middle text-[10px] font-black uppercase text-amber-200 shadow-sm"
        >
          <Zap className="h-3 w-3 fill-amber-300" />
          BAM!
        </span>
      );
    default:
      return token;
  }
}

/**
 * Renders Marvel United rule strings with colored inline icon badges for
 * [Attack], [Heroic], [Move], [Wild], [Civilian], [Thug], and [BAM!].
 */
export function ActionText({ text }: ActionTextProps) {
  const parts = text.split(TOKEN_REGEX);
  return (
    <span>
      {parts.map((part, idx) =>
        part.startsWith('[') && part.endsWith(']')
          ? renderToken(part, idx)
          : part,
      )}
    </span>
  );
}

export const THEME_ICONS: Record<ThemeTag, string> = {
  avengers: '🛡️',
  'nyc-street': '🏙️',
  'spider-verse': '🕸️',
  'x-men': '🧬',
  cosmic: '🪐',
  asgard: '⚡',
  wakanda: '🐾',
  mystic: '🔮',
  multiverse: '🌀',
  'hydra-aim': '🐙',
  'fantastic-four': '4️⃣',
  apocalypse: '⏳',
  gamma: '☢️',
};
