import {
  IconChecklist,
  IconLayoutGrid,
  IconMapPin,
  IconReceiptRupee,
  IconSparkles
} from '@tabler/icons-react';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import FadeContent from './react-bits/FadeContent.jsx';

function StateHeader() {
  const states = ['Uttar Pradesh', 'Maharashtra', 'Delhi', 'Bihar', 'Karnataka', 'Rajasthan'];
  return (
    <div className="flex flex-1 w-full h-full min-h-[7rem] flex-wrap content-center gap-2 rounded-xl bg-[var(--ground-ice)] border border-[var(--border-input)] p-4">
      {states.map((st, idx) => (
        <span
          key={st}
          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
            idx === 0
              ? 'bg-[var(--blue)] text-[var(--accent-ink)]'
              : idx === 1
                ? 'bg-[var(--surface-navy)] text-white border border-[var(--border-input)]'
                : 'bg-[var(--surface-card)] text-[var(--text-primary)] border border-[var(--border-card)]'
          }`}
        >
          {st}
        </span>
      ))}
    </div>
  );
}

function ChecklistHeader() {
  const rows = [
    { label: 'Aadhaar / Identity Proof', done: true },
    { label: 'Residence / Ration Card', done: true },
    { label: 'Swaghosna Self-Declaration', done: false }
  ];
  return (
    <div className="flex flex-1 w-full h-full min-h-[7rem] flex-col justify-center gap-2 rounded-xl bg-[var(--ground-ice)] border border-[var(--border-input)] p-3.5">
      {rows.map((r) => (
        <div
          key={r.label}
          className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-xs font-medium border ${
            r.done
              ? 'bg-[var(--checked-bg)] border-[var(--checked-border)] text-[var(--text-primary)]'
              : 'bg-[var(--surface-card)] border-[var(--border-input)] text-[var(--muted)]'
          }`}
        >
          <span className="truncate">{r.label}</span>
          <span
            className={`ml-2 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
              r.done
                ? 'bg-[var(--green)] text-white'
                : 'bg-[var(--surface-tile)] text-[var(--muted)]'
            }`}
          >
            {r.done ? '✓' : '·'}
          </span>
        </div>
      ))}
    </div>
  );
}

function FeeSplitHeader() {
  return (
    <div className="flex flex-1 w-full h-full min-h-[7rem] flex-col justify-center gap-2.5 rounded-xl bg-[var(--ground-ice)] border border-[var(--border-input)] p-4">
      <div className="flex items-center justify-between rounded-lg bg-[var(--surface-card)] border border-[var(--border-input)] px-3 py-2">
        <span className="text-xs font-medium text-[var(--muted)]">Official Portal Fee</span>
        <span className="rounded-full bg-[var(--green)] px-2.5 py-0.5 text-xs font-semibold text-white">Verified</span>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-[var(--surface-card)] border border-[var(--border-input)] px-3 py-2">
        <span className="text-xs font-medium text-[var(--muted)]">CSC / Jan Seva Charge</span>
        <span className="rounded-full bg-[#facc15] px-2.5 py-0.5 text-xs font-semibold text-[#082747]">Separate</span>
      </div>
    </div>
  );
}

function BilingualAiHeader() {
  return (
    <div className="flex flex-1 w-full h-full min-h-[7rem] flex-col justify-center gap-2.5 rounded-xl bg-[var(--surface-navy)] border border-[var(--border-input)] p-4 text-white">
      <div className="self-end rounded-xl bg-[#facc15] px-3.5 py-2 text-xs font-semibold text-[#082747] max-w-[85%]">
        Caste certificate ke liye kya documents chahiye?
      </div>
      <div className="self-start rounded-xl bg-[var(--surface-navy-deep)] border border-[#eab308] px-3.5 py-2 text-xs text-[#e2e8f0] max-w-[90%]">
        Aadhaar ID, niwas praman, photo aur Swaghosna Patra — state e-District portal link ready.
      </div>
    </div>
  );
}

function CategoriesHeader() {
  const dots = [
    { label: 'Jan Seva', color: '#f97316' },
    { label: 'Railway', color: '#facc15' },
    { label: 'Banking', color: '#eab308' },
    { label: 'Health', color: '#16a34a' }
  ];
  return (
    <div className="grid flex-1 w-full h-full min-h-[7rem] grid-cols-2 gap-2 rounded-xl bg-[var(--ground-ice)] border border-[var(--border-input)] p-3.5 content-center">
      {dots.map((d) => (
        <div key={d.label} className="flex items-center gap-2 rounded-lg bg-[var(--surface-card)] border border-[var(--border-input)] px-2.5 py-2">
          <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
          <span className="text-xs font-semibold text-[var(--text-primary)] truncate">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

const BENTO_ITEMS = [
  {
    title: 'State e-District Portal Routing',
    description: 'Select your state & district once to jump straight to your official local portal.',
    href: '#/service/caste-certificate',
    header: <StateHeader />,
    icon: <IconMapPin className="h-5 w-5 text-[var(--accent-text)]" />,
    colSpan: ''
  },
  {
    title: 'Interactive Document Checklists',
    description: 'Tick off Aadhaar, residence proof, and declarations—saved automatically in your browser.',
    href: '#/service/income-certificate',
    header: <ChecklistHeader />,
    icon: <IconChecklist className="h-5 w-5 text-[var(--green)]" />,
    colSpan: ''
  },
  {
    title: 'Transparent Fee Breakdown',
    description: 'Government portal fees kept separate from CSC / Jan Seva Kendra facilitation rates.',
    href: '#/service/domicile-certificate',
    header: <FeeSplitHeader />,
    icon: <IconReceiptRupee className="h-5 w-5 text-[var(--orange)]" />,
    colSpan: ''
  },
  {
    title: 'Bilingual Hindi & English AI Assistant',
    description: 'Ask about documents, eligibility, or timelines in simple Hindi or English and jump directly to matching checklists.',
    href: '#/ai',
    header: <BilingualAiHeader />,
    icon: <IconSparkles className="h-5 w-5 text-[var(--accent-text)]" />,
    colSpan: 'md:col-span-2'
  },
  {
    title: '8 Public Service Categories',
    description: 'Explore 24+ verified guides across Jan Seva, Identity, Banking, Railway, Education, and Health.',
    href: '#/categories',
    header: <CategoriesHeader />,
    icon: <IconLayoutGrid className="h-5 w-5 text-[var(--text-primary)]" />,
    colSpan: ''
  }
];

export default function CitizenBentoSection() {
  return (
    <section className="bento-section" aria-label="Citizen Toolkit Highlights">
      <div className="container">
        <FadeContent trigger="scroll" once duration={0.6} threshold={0.1}>
          <div className="section-header" style={{ marginBottom: 48 }}>
            <h2 className="section-title">Everything Needed Before You Apply</h2>
            <p className="section-sub">
              Explore DocuEase AI tools at a glance — state portal routing, saved checklists, and bilingual help.
            </p>
          </div>
        </FadeContent>

        <BentoGrid className="max-w-[1200px] md:auto-rows-[19rem]">
          {BENTO_ITEMS.map((item) => (
            <BentoGridItem
              key={item.title}
              className={`relative border-[var(--border-card)] bg-[var(--surface-card)] hover:border-[var(--blue)] dark:border-[var(--border-card)] dark:bg-[var(--surface-card)] ${item.colSpan}`}
              header={item.header}
              icon={item.icon}
              title={
                <a
                  href={item.href}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-text)] after:absolute after:inset-0 focus-visible:outline-none"
                >
                  {item.title}
                </a>
              }
              description={
                <span className="text-sm leading-relaxed text-[var(--muted)]">{item.description}</span>
              }
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
