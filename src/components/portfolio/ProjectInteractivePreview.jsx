import { useState } from 'react';
import { FiCheck, FiLayers, FiPlus, FiRadio, FiRotateCcw } from 'react-icons/fi';

const PosMiniPlayground = () => {
  const [table, setTable] = useState('Mesa 04');
  const [items, setItems] = useState([
    { id: 'bowl', name: 'Bowl Proteína', dept: 'Cocina', qty: 1, stockGram: 180 },
    { id: 'soda', name: 'Soda Frutos Rojos', dept: 'Bar', qty: 1, stockGram: 250 },
  ]);
  const [sentCount, setSentCount] = useState(0);

  const increment = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
    );
  };

  const totalGrams = items.reduce((acc, item) => acc + item.qty * item.stockGram, 0);

  return (
    <div className="space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {['Mesa 04', 'Mesa 07'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTable(t)}
              className={`px-3 py-1 rounded-full font-mono transition-all ${
                table === t
                  ? 'bg-ink text-paper font-medium'
                  : 'border border-ink/15 text-ink-muted hover:text-ink'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-ink-muted">
          KDS enviados: <strong className="text-brand">{sentCount}</strong>
        </span>
      </div>

      <div className="divide-y divide-ink/10 rounded-xl border border-ink/15 bg-paper">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between px-3.5 py-2.5">
            <div>
              <p className="font-medium text-ink">{item.name}</p>
              <p className="text-[11px] font-mono text-ink-muted">
                {item.dept} · -{item.qty * item.stockGram}g insumo
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-ink">x{item.qty}</span>
              <button
                type="button"
                onClick={() => increment(item.id)}
                className="p-1.5 rounded-full border border-ink/15 hover:bg-brand hover:border-brand hover:text-white text-ink transition-all active:scale-90"
                aria-label={`Agregar ${item.name}`}
              >
                <FiPlus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="font-mono text-[11px] text-ink-muted">
          Descuento estimado: <strong className="text-ink">{totalGrams}g</strong>
        </span>
        <button
          type="button"
          onClick={() => setSentCount((c) => c + 1)}
          className="px-3.5 py-1.5 rounded-full bg-brand hover:bg-brand-hover text-white font-medium transition-all active:scale-95"
        >
          Enviar a KDS ({table})
        </button>
      </div>
    </div>
  );
};

const SentinelMiniPlayground = () => {
  const [filter, setFilter] = useState('Todas');
  const [resolvedIds, setResolvedIds] = useState([]);

  const alerts = [
    { id: 'a1', zone: 'Sector Norte · Cam 12', severity: 'Alta', type: 'Congestión atípica' },
    { id: 'a2', zone: 'Av. Central · Nodo 04', severity: 'Media', type: 'Luminaria sin señal' },
    { id: 'a3', zone: 'Parque Sur · Cam 03', severity: 'Alta', type: 'Cruce peatonal bloqueado' },
  ];

  const visible = alerts.filter((a) => filter === 'Todas' || a.severity === filter);

  return (
    <div className="space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {['Todas', 'Alta', 'Media'].map((sev) => (
            <button
              key={sev}
              type="button"
              onClick={() => setFilter(sev)}
              className={`px-3 py-1 rounded-full font-mono transition-all ${
                filter === sev
                  ? 'bg-ink text-paper font-medium'
                  : 'border border-ink/15 text-ink-muted hover:text-ink'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>

        {resolvedIds.length > 0 ? (
          <button
            type="button"
            onClick={() => setResolvedIds([])}
            className="inline-flex items-center gap-1 text-[11px] text-ink-muted hover:text-ink"
          >
            <FiRotateCcw className="w-3 h-3" />
            <span>Reiniciar</span>
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-brand">
            <FiRadio className="w-3.5 h-3.5 animate-pulse" />
            <span>Monitoreo activo</span>
          </span>
        )}
      </div>

      <div className="space-y-1.5">
        {visible.map((alert) => {
          const isResolved = resolvedIds.includes(alert.id);
          return (
            <div
              key={alert.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-ink/15 bg-paper px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p
                  className={`font-medium truncate ${
                    isResolved ? 'line-through text-ink-muted' : 'text-ink'
                  }`}
                >
                  {alert.type}
                </p>
                <p className="text-[11px] font-mono text-ink-muted truncate">{alert.zone}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setResolvedIds((prev) =>
                    prev.includes(alert.id) ? prev : [...prev, alert.id]
                  )
                }
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono shrink-0 transition-all ${
                  isResolved
                    ? 'bg-emerald-600/15 text-emerald-800'
                    : 'border border-ink/15 hover:bg-brand hover:border-brand hover:text-white text-ink'
                }`}
              >
                {isResolved ? 'Verificada' : 'Verificar'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CleanArchMiniPlayground = () => {
  const layers = [
    {
      id: 'ui',
      name: 'Presentation / UI',
      detail: 'Componentes React, estados de vista y Tailwind CSS desacoplados del origen de datos.',
    },
    {
      id: 'usecase',
      name: 'Application / Use Cases',
      detail: 'Orquestación de carrito, filtros por familia olfativa y reglas de checkout.',
    },
    {
      id: 'domain',
      name: 'Domain Entities',
      detail: 'Modelos puros de Fragancia, Variante y Pedido sin dependencias de framework.',
    },
    {
      id: 'infra',
      name: 'Infrastructure / Supabase',
      detail: 'Repositorios concretos que implementan los contratos hacia PostgreSQL y Storage.',
    },
  ];
  const [activeId, setActiveId] = useState('ui');
  const activeLayer = layers.find((l) => l.id === activeId) || layers[0];

  return (
    <div className="space-y-3 text-xs">
      <div className="grid grid-cols-2 gap-2">
        {layers.map((layer) => (
          <button
            key={layer.id}
            type="button"
            onClick={() => setActiveId(layer.id)}
            className={`px-3 py-2 rounded-xl text-left font-mono text-[11px] border transition-all ${
              activeId === layer.id
                ? 'border-ink bg-ink text-paper'
                : 'border-ink/15 bg-paper text-ink-muted hover:text-ink'
            }`}
          >
            {layer.name}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-ink/15 bg-paper p-3.5 animate-reveal" key={activeLayer.id}>
        <p className="font-mono text-[11px] text-brand mb-1">{activeLayer.name}</p>
        <p className="text-ink leading-relaxed">{activeLayer.detail}</p>
      </div>
    </div>
  );
};

const CatalogSwatchPlayground = () => {
  const finishes = [
    {
      id: 'roble',
      name: 'Roble Europeo',
      swatch: 'from-amber-700 to-amber-900',
      spec: 'Chapa natural · Acabado poro abierto mate · Uso residencial/corporativo',
    },
    {
      id: 'nogal',
      name: 'Nogal Arquitectónico',
      swatch: 'from-stone-700 to-stone-950',
      spec: 'Tablero arquitectónico · Sellado poliuretano UV · Alta resistencia',
    },
    {
      id: 'grafito',
      name: 'Laca Grafito Satinada',
      swatch: 'from-slate-600 to-slate-900',
      spec: 'MDF hidrófugo · Laca catalizada · Herrajes cierre lento',
    },
  ];
  const [active, setActive] = useState(finishes[0]);

  return (
    <div className="space-y-3 text-xs">
      <div className="grid grid-cols-3 gap-2">
        {finishes.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className={`p-2 rounded-xl border text-left transition-all ${
              active.id === item.id
                ? 'border-ink bg-paper'
                : 'border-ink/15 bg-paper/60 hover:border-ink/40'
            }`}
          >
            <div className={`h-6 w-full rounded-md bg-gradient-to-br ${item.swatch} mb-1.5`} />
            <p className="font-medium text-ink truncate text-[11px]">{item.name}</p>
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-ink/15 bg-paper p-3 animate-reveal" key={active.id}>
        <p className="font-mono text-[11px] text-brand mb-1">{active.name}</p>
        <p className="text-ink leading-relaxed">{active.spec}</p>
      </div>
    </div>
  );
};

const GenericInteractivePreview = ({ project }) => {
  const [checked, setChecked] = useState(0);
  const items = project.highlights || [];

  return (
    <div className="space-y-2 text-xs">
      <p className="font-mono text-[11px] text-ink-muted">
        Puntos clave de arquitectura:
      </p>
      <div className="space-y-1.5">
        {items.map((item, idx) => {
          const active = checked === idx;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setChecked(idx)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all ${
                active
                  ? 'border-ink bg-ink text-paper'
                  : 'border-ink/15 bg-paper text-ink hover:border-ink/40'
              }`}
            >
              <FiCheck className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-brand' : 'text-ink-muted'}`} />
              <span>{item}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const ProjectInteractivePreview = ({ project }) => {
  if (!project) return null;

  return (
    <div className="rounded-2xl border border-ink/15 bg-paper-alt/65 p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-3">
        <div className="flex items-center gap-2">
          <FiLayers className="w-3.5 h-3.5 text-brand" />
          <span className="font-mono text-[11px] text-ink font-medium">
            Demo interactiva · {project.title}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          Interactivo
        </span>
      </div>

      {project.demoType === 'pos' && <PosMiniPlayground />}
      {project.demoType === 'sentinel' && <SentinelMiniPlayground />}
      {project.demoType === 'clean-arch' && <CleanArchMiniPlayground />}
      {project.demoType === 'catalog' && <CatalogSwatchPlayground />}
      {!['pos', 'sentinel', 'clean-arch', 'catalog'].includes(project.demoType) && (
        <GenericInteractivePreview project={project} />
      )}
    </div>
  );
};

export default ProjectInteractivePreview;
