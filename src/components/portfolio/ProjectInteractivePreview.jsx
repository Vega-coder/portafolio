import { useState } from 'react';
import { FiCheck, FiLayers, FiPlus, FiRotateCcw } from 'react-icons/fi';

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
              className={`px-2.5 py-1 rounded-md font-mono transition-colors ${
                table === t
                  ? 'bg-white text-zinc-950 font-semibold'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          KDS enviados: <strong className="text-brand">{sentCount}</strong>
        </span>
      </div>

      <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-darker/80">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between px-3 py-2.5">
            <div>
              <p className="font-medium text-zinc-200">{item.name}</p>
              <p className="text-[11px] font-mono text-zinc-500">
                {item.dept} · -{item.qty * item.stockGram}g insumo
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-zinc-300">x{item.qty}</span>
              <button
                type="button"
                onClick={() => increment(item.id)}
                className="p-1.5 rounded-md bg-white/[0.06] hover:bg-brand hover:text-white text-zinc-300 transition-colors"
                aria-label={`Agregar ${item.name}`}
              >
                <FiPlus className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="font-mono text-[11px] text-zinc-400">
          Descuento estimado: {totalGrams}g
        </span>
        <button
          type="button"
          onClick={() => setSentCount((c) => c + 1)}
          className="px-3 py-1.5 rounded-lg bg-brand hover:bg-brand-hover text-white font-medium transition-colors"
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
              className={`px-2.5 py-1 rounded-md font-mono transition-colors ${
                filter === sev
                  ? 'bg-white text-zinc-950 font-semibold'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
        {resolvedIds.length > 0 && (
          <button
            type="button"
            onClick={() => setResolvedIds([])}
            className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-zinc-200"
          >
            <FiRotateCcw className="w-3 h-3" />
            <span>Reiniciar</span>
          </button>
        )}
      </div>

      <div className="space-y-1.5">
        {visible.map((alert) => {
          const isResolved = resolvedIds.includes(alert.id);
          return (
            <div
              key={alert.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-darker/80 px-3 py-2"
            >
              <div className="min-w-0">
                <p className={`font-medium truncate ${isResolved ? 'line-through text-zinc-500' : 'text-zinc-200'}`}>
                  {alert.type}
                </p>
                <p className="text-[11px] font-mono text-zinc-500 truncate">{alert.zone}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setResolvedIds((prev) =>
                    prev.includes(alert.id) ? prev : [...prev, alert.id]
                  )
                }
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono shrink-0 transition-colors ${
                  isResolved
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-white/[0.06] hover:bg-brand hover:text-white text-zinc-300'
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
      <div className="grid grid-cols-2 gap-1.5">
        {layers.map((layer) => (
          <button
            key={layer.id}
            type="button"
            onClick={() => setActiveId(layer.id)}
            className={`px-2.5 py-2 rounded-lg text-left font-mono text-[11px] border transition-colors ${
              activeId === layer.id
                ? 'border-brand/60 bg-brand/10 text-white'
                : 'border-white/[0.08] bg-darker/80 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {layer.name}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-white/[0.08] bg-darker/80 p-3">
        <p className="font-mono text-[11px] text-brand mb-1">{activeLayer.name}</p>
        <p className="text-zinc-300 leading-relaxed">{activeLayer.detail}</p>
      </div>
    </div>
  );
};

const GenericInteractivePreview = ({ project }) => {
  const [checked, setChecked] = useState(0);
  const items = project.highlights || [];

  return (
    <div className="space-y-2 text-xs">
      <p className="font-mono text-[11px] text-zinc-500">
        Explora los puntos clave de arquitectura:
      </p>
      <div className="space-y-1.5">
        {items.map((item, idx) => {
          const active = checked === idx;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setChecked(idx)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left transition-colors ${
                active
                  ? 'border-brand/50 bg-brand/10 text-zinc-100'
                  : 'border-white/[0.07] bg-darker/80 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <FiCheck className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-brand' : 'text-zinc-600'}`} />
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
    <div className="rounded-2xl border border-white/[0.08] bg-dark/90 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
        <div className="flex items-center gap-2">
          <FiLayers className="w-3.5 h-3.5 text-brand" />
          <span className="font-mono text-[11px] text-zinc-300">
            Simulación interactiva · {project.title}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          Live UI
        </span>
      </div>

      {project.demoType === 'pos' && <PosMiniPlayground />}
      {project.demoType === 'sentinel' && <SentinelMiniPlayground />}
      {project.demoType === 'clean-arch' && <CleanArchMiniPlayground />}
      {!['pos', 'sentinel', 'clean-arch'].includes(project.demoType) && (
        <GenericInteractivePreview project={project} />
      )}
    </div>
  );
};

export default ProjectInteractivePreview;
