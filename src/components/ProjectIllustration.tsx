import type { ProjectItem } from '../types/portfolio';

interface ProjectIllustrationProps {
  visualType: ProjectItem['visualType'];
  badgeLabel: string;
}

export function ProjectIllustration({ visualType, badgeLabel }: ProjectIllustrationProps) {
  return (
    <div className="relative h-52 w-full overflow-hidden rounded-xl border border-slate-300/80 bg-[#070C0A] dark:border-white/10">
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(52,211,153,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,211,153,0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
        aria-hidden="true"
      />

      <div className="absolute left-3 top-3 z-10 rounded-md border border-emerald-400/25 bg-obsidian-950/85 px-2 py-0.5 font-mono text-[10px] text-emerald-300 backdrop-blur-sm">
        {badgeLabel}
      </div>

      {visualType === 'chd-ai' && (
        <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
          <g transform="translate(26, 48)">
            <text x="0" y="10" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
              CONCEPTUAL SHAP ATTRIBUTION VIEW
            </text>
            {[
              { label: 'systolic_bp', width: 148, positive: true, y: 28 },
              { label: 'age_years', width: 122, positive: true, y: 52 },
              { label: 'tot_chol', width: 92, positive: true, y: 76 },
              { label: 'glucose', width: 74, positive: true, y: 100 },
              { label: 'hdl_proxy', width: 58, positive: false, y: 124 }
            ].map((bar) => (
              <g key={bar.label} transform={`translate(0, ${bar.y})`}>
                <text x="0" y="11" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  {bar.label}
                </text>
                <rect x="88" y="2" width="210" height="12" rx="3" fill="#0F1714" />
                <rect
                  x={bar.positive ? 190 : 190 - bar.width}
                  y="2"
                  width={bar.width / 1.4}
                  height="12"
                  rx="3"
                  fill={bar.positive ? '#10B981' : '#38BDF8'}
                  fillOpacity="0.82"
                />
              </g>
            ))}
            <line x1="190" y1="22" x2="190" y2="142" stroke="#475569" strokeDasharray="3 3" />
            <rect x="314" y="28" width="68" height="110" rx="8" fill="#0D1411" stroke="#10B981" strokeOpacity="0.35" />
            <text x="348" y="64" textAnchor="middle" fill="#34D399" fontSize="11" fontFamily="JetBrains Mono, monospace">
              GBDT
            </text>
            <text x="348" y="82" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              LightGBM
            </text>
            <text x="348" y="96" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              XGBoost
            </text>
            <text x="348" y="114" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="JetBrains Mono, monospace">
              + SHAP
            </text>
          </g>
        </svg>
      )}

      {visualType === 'iam-pam' && (
        <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
          <g transform="translate(22, 52)">
            {[
              { x: 0, title: 'Entra ID', sub: 'RBAC & Policy' },
              { x: 126, title: 'PAM Vault', sub: 'JIT Broker' },
              { x: 252, title: 'Linux Host', sub: 'Least Priv' }
            ].map((node, idx) => (
              <g key={node.title} transform={`translate(${node.x}, 24)`}>
                <rect
                  width="106"
                  height="68"
                  rx="10"
                  fill="#0D1411"
                  stroke="#10B981"
                  strokeOpacity={idx === 1 ? '0.65' : '0.32'}
                  strokeWidth="1.2"
                />
                <text x="53" y="30" textAnchor="middle" fill="#ECFDF5" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  {node.title}
                </text>
                <text x="53" y="48" textAnchor="middle" fill="#34D399" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  {node.sub}
                </text>
              </g>
            ))}
            <path d="M106 58 L126 58" stroke="#34D399" strokeWidth="1.5" />
            <path d="M232 58 L252 58" stroke="#34D399" strokeWidth="1.5" />
            <rect x="0" y="108" width="358" height="24" rx="6" fill="#0F1915" stroke="#10B981" strokeOpacity="0.2" />
            <text x="12" y="124" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
              SESSION_AUDIT: BeyondTrust / CyberArk architecture study · LAB ACTIVE
            </text>
          </g>
        </svg>
      )}

      {visualType === 'siem-lab' && (
        <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
          <g transform="translate(24, 48)">
            <rect x="0" y="10" width="372" height="122" rx="10" fill="#0B110F" stroke="#10B981" strokeOpacity="0.28" />
            <text x="14" y="30" fill="#34D399" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              ubuntu@sec-lab:~$ journalctl -u ssh --since &quot;lab-window&quot;
            </text>
            <text x="14" y="52" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
              [AUTH]   sshd: key-based verification enforced (password=off)
            </text>
            <text x="14" y="72" fill="#FBBF24" fontSize="9" fontFamily="JetBrains Mono, monospace">
              [ALERT]  sudo: privilege check logged -&gt; triage checklist #04
            </text>
            <text x="14" y="92" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
              [DOCKER] isolated sensor container healthy · port policy OK
            </text>
            <rect x="14" y="106" width="120" height="14" rx="4" fill="#10B981" fillOpacity="0.16" />
            <text x="22" y="116" fill="#34D399" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              ONGOING LAB EXERCISE
            </text>
          </g>
        </svg>
      )}

      {visualType === 'movie-app' && (
        <div className="flex h-full items-end justify-center gap-4 px-6 pt-10" aria-hidden="true">
          <div className="h-40 w-36 rounded-t-2xl border border-b-0 border-emerald-400/30 bg-obsidian-900 p-2.5">
            <div className="h-3 w-20 rounded bg-white/10" />
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <div className="h-16 rounded-lg bg-emerald-500/20 border border-emerald-400/20" />
              <div className="h-16 rounded-lg bg-white/5 border border-white/10" />
              <div className="h-10 rounded-lg bg-white/5 border border-white/10" />
              <div className="h-10 rounded-lg bg-emerald-500/10 border border-emerald-400/15" />
            </div>
          </div>
          <div className="hidden h-32 w-44 rounded-t-xl border border-b-0 border-white/15 bg-obsidian-850 p-3 sm:block">
            <div className="font-mono text-[9px] text-emerald-300">REST API + APPWRITE</div>
            <div className="mt-2 h-2.5 w-28 rounded bg-white/15" />
            <div className="mt-1.5 h-2 w-24 rounded bg-white/10" />
            <div className="mt-4 flex gap-1.5">
              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[8px] text-emerald-300">Expo</span>
              <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[8px] text-slate-300">RN</span>
            </div>
          </div>
        </div>
      )}

      {visualType === 'food-app' && (
        <div className="flex h-full items-end justify-center gap-4 px-6 pt-10" aria-hidden="true">
          <div className="h-40 w-40 rounded-t-2xl border border-b-0 border-emerald-400/30 bg-obsidian-900 p-3">
            <div className="flex items-center justify-between">
              <span className="h-2.5 w-14 rounded bg-emerald-400/35" />
              <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[8px] text-emerald-300">
                CART
              </span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-2">
                <span className="h-2 w-16 rounded bg-white/20" />
                <span className="h-2 w-6 rounded bg-emerald-400/40" />
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-2">
                <span className="h-2 w-14 rounded bg-white/20" />
                <span className="h-2 w-6 rounded bg-emerald-400/40" />
              </div>
            </div>
            <div className="mt-3 h-5 w-full rounded-md bg-emerald-600/80" />
          </div>
          <div className="hidden h-28 w-40 rounded-t-xl border border-b-0 border-white/15 bg-obsidian-850 p-3 sm:block">
            <div className="font-mono text-[9px] text-emerald-300">ZUSTAND STORE</div>
            <div className="mt-2 font-mono text-[8px] text-slate-400">addItem()</div>
            <div className="mt-1 font-mono text-[8px] text-slate-400">updateQty()</div>
            <div className="mt-1 font-mono text-[8px] text-slate-400">syncAppwrite()</div>
          </div>
        </div>
      )}

      {visualType === 'cafe-web' && (
        <div className="flex h-full items-end justify-center px-6 pt-10" aria-hidden="true">
          <div className="h-40 w-full max-w-xs rounded-t-xl border border-b-0 border-emerald-400/30 bg-obsidian-900 p-3">
            <div className="flex items-center gap-1.5 border-b border-white/10 pb-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400/60" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="ml-2 font-mono text-[8px] text-slate-400">cafe-ordering.app</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="col-span-2 space-y-2">
                <div className="h-12 rounded-lg border border-white/10 bg-white/5" />
                <div className="h-12 rounded-lg border border-white/10 bg-white/5" />
              </div>
              <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 p-2">
                <div className="h-2 w-full rounded bg-emerald-400/40" />
                <div className="mt-2 h-2 w-3/4 rounded bg-white/15" />
                <div className="mt-6 h-4 w-full rounded bg-emerald-500/50" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
