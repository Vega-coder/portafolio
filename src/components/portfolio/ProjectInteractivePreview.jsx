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
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold'
                  : 'border border-[#2A0E61] text-slate-300 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          KDS enviados: <strong className="text-cyan-400">{sentCount}</strong>
        </span>
      </div>

      <div className="divide-y divide-[#2A0E61] rounded-xl border border-[#2A0E61] bg-[#030014]/70">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between px-3.5 py-2.5">
            <div>
              <p className="font-medium text-white">{item.name}</p>
              <p className="text-[11px] font-mono text-slate-400">
                <span className="text-purple-400">{item.dept}</span> · -{item.qty * item.stockGram}g insumo
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-slate-200">x{item.qty}</span>
              <button
                type="button"
                onClick={() => increment(item.id)}
                className="p-1.5 rounded-full border border-[#2A0E61] hover:border-cyan-400 hover:text-cyan-300 text-slate-200 transition-all active:scale-90"
                aria-label={`Agregar ${item.name}`}
              >
                <FiPlus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="font-mono text-[11px] text-slate-400">
          Descuento estimado: <strong className="text-cyan-300">{totalGrams}g</strong>
        </span>
        <button
          type="button"
          onClick={() => setSentCount((c) => c + 1)}
          className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold transition-opacity hover:opacity-90 active:scale-95"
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
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold'
                  : 'border border-[#2A0E61] text-slate-300 hover:text-white'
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
            className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white"
          >
            <FiRotateCcw className="w-3 h-3" />
            <span>Reiniciar</span>
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-400">
            <FiRadio className="w-3.5 h-3.5 animate-pulse" />
            <span>Radar activo</span>
          </span>
        )}
      </div>

      <div className="space-y-1.5">
        {visible.map((alert) => {
          const isResolved = resolvedIds.includes(alert.id);
          return (
            <div
              key={alert.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#2A0E61] bg-[#030014]/70 px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p
                  className={`font-medium truncate ${
                    isResolved ? 'line-through text-slate-500' : 'text-white'
                  }`}
                >
                  {alert.type}
                </p>
                <p className="text-[11px] font-mono text-slate-400 truncate">{alert.zone}</p>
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
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500 hover:text-slate-950'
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
                ? 'border-cyan-400/50 bg-purple-500/20 text-white'
                : 'border-[#2A0E61] bg-[#030014]/70 text-slate-400 hover:text-slate-200'
            }`}
          >
            {layer.name}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-[#2A0E61] bg-[#030014]/80 p-3.5 animate-reveal" key={activeLayer.id}>
        <p className="font-mono text-[11px] text-cyan-400 mb-1">{activeLayer.name}</p>
        <p className="text-slate-200 leading-relaxed">{activeLayer.detail}</p>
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
      swatch: 'from-stone-600 to-stone-900',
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
                ? 'border-cyan-400 bg-purple-500/15'
                : 'border-[#2A0E61] bg-[#030014]/70 hover:border-purple-400/50'
            }`}
          >
            <div className={`h-6 w-full rounded-md bg-gradient-to-br ${item.swatch} mb-1.5`} />
            <p className="font-medium text-slate-200 truncate text-[11px]">{item.name}</p>
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-[#2A0E61] bg-[#030014]/80 p-3 animate-reveal" key={active.id}>
        <p className="font-mono text-[11px] text-cyan-400 mb-1">{active.name}</p>
        <p className="text-slate-300 leading-relaxed">{active.spec}</p>
      </div>
    </div>
  );
};

const GenericInteractivePreview = ({ project }) => {
  const [checked, setChecked] = useState(0);
  const items = project.highlights || [];

  return (
    <div className="space-y-2 text-xs">
      <p className="font-mono text-[11px] text-slate-400">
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
                  ? 'border-cyan-400/50 bg-purple-500/20 text-white'
                  : 'border-[#2A0E61] bg-[#030014]/70 text-slate-300 hover:border-purple-400/40'
              }`}
            >
              <FiCheck className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-cyan-400' : 'text-slate-500'}`} />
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
    <div className="rounded-2xl border border-[#2A0E61] bg-[#0d0225]/60 p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 border-b border-[#2A0E61] pb-3">
        <div className="flex items-center gap-2">
          <FiLayers className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[11px] text-slate-200">
            Demo interactiva · {project.title}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-400">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          En vivo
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
