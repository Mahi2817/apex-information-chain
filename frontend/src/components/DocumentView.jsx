import React, { useMemo, useRef, useState } from 'react';
import {
  Upload,
  LayoutGrid,
  Image as ImageIcon,
  FileText,
  CheckCircle2,
  BarChart3,
  AlertTriangle,
  Truck,
  Mic,
  Building2,
} from 'lucide-react';

const COLLECTIONS = [
  { id: 'all', label: 'All files', icon: LayoutGrid },
  { id: 'Creative', label: 'Creatives', icon: ImageIcon },
  { id: 'Brief', label: 'Briefs', icon: FileText },
  { id: 'Approval', label: 'Approvals', icon: CheckCircle2 },
  { id: 'Report', label: 'Reports', icon: BarChart3 },
];

const INITIAL_DOCUMENTS = [
  {
    id: 'doc1',
    title: 'FSR launch key visual',
    category: 'Creative',
    size: '2.4 MB',
    date: '12 Nov',
    previewType: 'trucks',
  },
  {
    id: 'doc2',
    title: 'Tipper fleet day run-sheet',
    category: 'Brief',
    size: '180 KB',
    date: '10 Nov',
    previewType: 'tipper',
  },
  {
    id: 'doc3',
    title: 'Tunland promo approval',
    category: 'Approval',
    size: '96 KB',
    date: '08 Nov',
    previewType: 'tunland',
  },
  {
    id: 'doc4',
    title: 'October marketing report',
    category: 'Report',
    size: '1.1 MB',
    date: '02 Nov',
    previewType: 'report',
  },
  {
    id: 'doc5',
    title: 'Ev demo booth layout',
    category: 'Creative',
    size: '3.8 MB',
    date: '14 Nov',
    previewType: 'booth',
  },
  {
    id: 'doc6',
    title: 'Radio jingle script',
    category: 'Brief',
    size: '44 KB',
    date: '30 Oct',
    previewType: 'radio',
  },
  {
    id: 'doc7',
    title: 'Broker referral sign-off',
    category: 'Approval',
    size: '120 KB',
    date: '05 Nov',
    previewType: 'finance',
  },
  {
    id: 'doc8',
    title: 'Showroom photo set',
    category: 'Creative',
    size: '8.2 MB',
    date: '29 Sep',
    previewType: 'showroom',
  },
];

function DocumentThumbnail({ type }) {
  if (type === 'report') {
    return (
      <div className="flex h-28 w-full flex-col justify-between bg-slate-50 p-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#16a34a]" />
          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
            Apex
          </span>
        </div>
        <div>
          <p className="text-[10px] font-semibold text-slate-700">
            October 2026 marketing report
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            <div className="rounded bg-white p-1.5 shadow-sm">
              <div className="h-1 w-8 rounded bg-[#1e5f3e]" />
              <div className="mt-1 h-1 w-5 rounded bg-slate-200" />
            </div>
            <div className="rounded bg-white p-1.5 shadow-sm">
              <div className="h-1 w-6 rounded bg-[#16a34a]" />
              <div className="mt-1 h-1 w-4 rounded bg-slate-200" />
            </div>
            <div className="rounded bg-white p-1.5 shadow-sm">
              <div className="h-1 w-7 rounded bg-emerald-400" />
              <div className="mt-1 h-1 w-5 rounded bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'radio') {
    return (
      <div className="flex h-28 w-full items-center justify-center bg-gradient-to-br from-slate-800 via-slate-700 to-amber-900/80 text-white">
        <Mic className="h-10 w-10 text-amber-200/90" />
      </div>
    );
  }

  if (type === 'booth') {
    return (
      <div className="flex h-28 w-full items-center justify-center bg-gradient-to-br from-slate-900 via-sky-900 to-cyan-800 text-white">
        <Building2 className="h-10 w-10 text-sky-200/90" />
      </div>
    );
  }

  if (type === 'showroom') {
    return (
      <div className="flex h-28 w-full items-center justify-center bg-gradient-to-br from-stone-800 via-stone-700 to-amber-800 text-white">
        <Truck className="h-10 w-10 text-amber-100/90" />
      </div>
    );
  }

  if (type === 'finance') {
    return (
      <div className="flex h-28 w-full flex-col justify-center gap-2 bg-gradient-to-br from-sky-50 to-slate-100 px-4">
        <div className="h-2 w-3/4 rounded bg-sky-200" />
        <div className="h-2 w-1/2 rounded bg-slate-200" />
        <div className="h-2 w-2/3 rounded bg-emerald-200" />
      </div>
    );
  }

  if (type === 'tipper') {
    return (
      <div className="flex h-28 w-full items-center justify-center gap-3 bg-gradient-to-br from-amber-50 via-stone-100 to-slate-200">
        <Truck className="h-10 w-10 text-slate-700" />
        <Truck className="h-10 w-10 text-slate-700" />
      </div>
    );
  }

  if (type === 'tunland') {
    return (
      <div className="flex h-28 w-full items-center justify-center bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400">
        <div className="rounded-lg bg-slate-900/80 px-4 py-1.5 text-[11px] font-bold tracking-widest text-white">
          TUNLAND
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-28 w-full items-center justify-center gap-4 bg-gradient-to-br from-slate-50 to-slate-100">
      <Truck className="h-10 w-10 text-slate-800" />
      <Truck className="h-10 w-10 text-slate-800" />
    </div>
  );
}

function getBadgeStyle(category) {
  switch (category) {
    case 'Creative':
      return 'bg-[#e6f6ec] text-[#15803d]';
    case 'Brief':
      return 'bg-slate-100 text-slate-700';
    case 'Approval':
      return 'bg-emerald-50 text-[#1e5f3e]';
    case 'Report':
      return 'bg-sky-50 text-sky-700';
    default:
      return 'bg-slate-100 text-slate-600';
  }
}

export default function DocumentView() {
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [activeCollection, setActiveCollection] = useState('all');
  const fileInputRef = useRef(null);

  const filteredDocuments = useMemo(() => {
    if (activeCollection === 'all') return documents;
    return documents.filter((d) => d.category === activeCollection);
  }, [documents, activeCollection]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeLabel =
      file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    const today = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
    });
    const newDoc = {
      id: `doc-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      category: activeCollection === 'all' ? 'Creative' : activeCollection,
      size: sizeLabel,
      date: today,
      previewType: 'trucks',
    };
    setDocuments((prev) => [newDoc, ...prev]);
    e.target.value = '';
  };

  return (
    <div className="space-y-5">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Page header */}
      <div className="flex flex-wrap items-center gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">
            Document
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Creatives, briefs, approvals and reports — one library.
          </p>
        </div>

        <button
          type="button"
          onClick={handleUploadClick}
          className="inline-flex items-center gap-2 rounded-lg bg-[#16d94b] px-4 py-2 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
        >
          <Upload className="h-3.5 w-3.5 stroke-[2.2]" />
          Upload
        </button>
      </div>

      {/* Main layout: Collections sidebar + Grid */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Left Collections panel */}
        <aside className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] lg:col-span-3 xl:col-span-2">
          <p className="mb-2.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Collections
          </p>

          <nav className="space-y-1">
            {COLLECTIONS.map((col) => {
              const Icon = col.icon;
              const active = activeCollection === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setActiveCollection(col.id)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                    active
                      ? 'bg-[#e6f3ea] text-[#0f3d24]'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      active ? 'text-[#15803d]' : 'text-slate-400'
                    }`}
                  />
                  {col.label}
                </button>
              );
            })}
          </nav>

          {/* Warning notice */}
          <div className="mt-4 flex items-start gap-2 rounded-lg bg-rose-50/80 p-3 text-[11px] leading-snug text-rose-700">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
            <span>3 activities have no approved creative on file.</span>
          </div>
        </aside>

        {/* Right document cards grid */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-9 xl:col-span-10 xl:grid-cols-4">
          {filteredDocuments.map((doc) => (
            <article
              key={doc.id}
              className="group overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:border-[#16d94b]"
            >
              <div className="overflow-hidden border-b border-slate-100">
                <DocumentThumbnail type={doc.previewType} />
              </div>

              <div className="p-3.5">
                <h3 className="truncate text-xs font-semibold text-slate-900">
                  {doc.title}
                </h3>
                <div className="mt-2 flex items-center gap-2 text-[10px] text-slate-400">
                  <span
                    className={`rounded-full px-2 py-0.5 font-medium ${getBadgeStyle(
                      doc.category
                    )}`}
                  >
                    {doc.category}
                  </span>
                  <span>{doc.size}</span>
                  <span>{doc.date}</span>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
