'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Play, Pause, Maximize2, Layers } from 'lucide-react';
import type { ProjectItem } from '@/modules/projects/data/projects';

interface ProjectCapturePlayerProps {
  project: ProjectItem;
  onExpand?: () => void;
  defaultMode?: 'image' | 'motion';
  compact?: boolean;
}

const FINTECH_ROWS = [
  { id: 'LQ-9401', bank: 'Santander Corp', amount: 'USD 420.000,00', latency: '34 ms', state: 'Liquidado' },
  { id: 'LQ-9402', bank: 'BBVA Tesorería', amount: 'EUR 185.400,00', latency: '29 ms', state: 'Liquidado' },
  { id: 'LQ-9403', bank: 'Galicia Empresas', amount: 'USD 94.250,00', latency: '38 ms', state: 'Conciliando' },
  { id: 'LQ-9404', bank: 'JP Morgan NY', amount: 'USD 1.150.000,00', latency: '41 ms', state: 'Liquidado' },
];

const HEALTH_SLOTS = [
  { clinic: 'Sede Centro', doctor: 'Dra. M. Quiroga', slot: '09:30 – 10:00', room: 'Consultorio 04', status: 'Confirmado' },
  { clinic: 'Sede Norte', doctor: 'Dr. L. Ferreyra', slot: '09:45 – 10:15', room: 'Diagnóstico 02', status: 'En sala' },
  { clinic: 'Sede Oeste', doctor: 'Dra. C. Benítez', slot: '10:00 – 10:30', room: 'Consultorio 11', status: 'Sincronizado' },
  { clinic: 'Sede Sur', doctor: 'Dr. R. Salgado', slot: '10:15 – 10:45', room: 'Quirófano 01', status: 'Confirmado' },
];

const COMMERCE_ORDERS = [
  { sku: 'AUS-4402', item: 'Lote Indumentaria Técnica', wh1: 1240, wh2: 680, wh3: 410, state: 'Reservado' },
  { sku: 'AUS-4418', item: 'Módulo Logístico Modular', wh1: 890, wh2: 520, wh3: 305, state: 'Despachado' },
  { sku: 'AUS-4429', item: 'Kit Empaque Industrial', wh1: 2150, wh2: 1120, wh3: 740, state: 'Reservado' },
  { sku: 'AUS-4451', item: 'Contenedor Térmico B2B', wh1: 430, wh2: 290, wh3: 185, state: 'Verificado' },
];

export function ProjectCapturePlayer({
  project,
  onExpand,
  defaultMode = 'image',
  compact = false,
}: ProjectCapturePlayerProps) {
  const [mode, setMode] = useState<'image' | 'motion'>(defaultMode);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (mode !== 'motion' || !isPlaying || prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % 4);
    }, 1800);
    return () => window.clearInterval(interval);
  }, [mode, isPlaying, prefersReducedMotion]);

  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#0B0B0E]">
      {/* Architectural browser window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#101014] px-4 py-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
          </div>
          <span className="truncate font-mono text-[11px] text-[#8E8E98]">{project.frameUrl}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Interactive view switcher: static screenshot vs short animated capture */}
          <div
            role="tablist"
            aria-label={`Modo de visualización de ${project.title}`}
            className="inline-flex items-center rounded-md border border-white/[0.08] bg-[#070709] p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'image'}
              onClick={() => setMode('image')}
              className={`rounded px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                mode === 'image'
                  ? 'bg-white text-[#060607]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Captura
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'motion'}
              onClick={() => {
                setMode('motion');
                setIsPlaying(true);
              }}
              className={`rounded px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                mode === 'motion'
                  ? 'bg-white text-[#060607]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Secuencia
            </button>
          </div>

          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label={`Ampliar vista de ${project.title}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.02] text-[#A1A1AA] transition-colors duration-150 hover:border-white/[0.18] hover:text-white cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Viewport content: High-res image or animated capture sequence */}
      <div className={`relative aspect-video w-full overflow-hidden bg-[#08080B]`}>
        <AnimatePresence mode="wait">
          {mode === 'image' ? (
            <motion.div
              key="static-image"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative h-full w-full"
            >
              {!imgError ? (
                <Image
                  src={project.image}
                  alt={`Interfaz del proyecto ${project.title} desarrollado para ${project.client}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  onError={() => setImgError(true)}
                  className={`object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03] ${
                    project.imageCropClass ?? ''
                  }`}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#121218] to-[#08080B] p-6 text-center">
                  <Layers className="h-7 w-7 text-[#71717A]" />
                  <p className="font-display text-sm font-medium text-[#E4E4E7]">{project.title}</p>
                  <p className="text-xs text-[#71717A]">{project.client}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#060607]/60 to-transparent"
              />
            </motion.div>
          ) : (
            <motion.div
              key="motion-capture"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative flex h-full w-full flex-col justify-between bg-[#09090C] p-4 sm:p-5"
            >
              {/* Animated product capture per project domain */}
              <div className="flex-1 overflow-hidden">
                {project.captureType === 'fintech' && (
                  <div className="flex h-full flex-col justify-between gap-3">
                    <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-2.5">
                      <div>
                        <p className="text-xs font-medium text-[#A1A1AA]">Liquidación interbancaria en curso</p>
                        <p className="font-mono text-lg font-medium text-white tabular-nums sm:text-xl">
                          USD {(12480000 + stepIndex * 315400).toLocaleString('es-AR')}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                        Lote #{4820 + stepIndex} · 36 ms p95
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {FINTECH_ROWS.map((row, idx) => {
                        const active = idx === stepIndex;
                        return (
                          <motion.div
                            key={row.id}
                            animate={{
                              backgroundColor: active ? 'rgba(59, 130, 246, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                              borderColor: active ? 'rgba(59, 130, 246, 0.35)' : 'rgba(255, 255, 255, 0.06)',
                            }}
                            transition={{ duration: 0.25 }}
                            className="grid grid-cols-4 items-center gap-2 rounded-md border px-3 py-2 font-mono text-[11px] tabular-nums"
                          >
                            <span className="text-white">{row.id}</span>
                            <span className="truncate font-sans text-[#A1A1AA]">{row.bank}</span>
                            <span className="text-right text-[#E4E4E7]">{row.amount}</span>
                            <span className={`text-right ${active ? 'text-[#93C5FD]' : 'text-[#71717A]'}`}>
                              {active ? 'Verificado' : row.state}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {project.captureType === 'logistics' && (
                  <div className="flex h-full flex-col justify-between gap-3">
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                      <span className="text-xs font-medium text-[#E4E4E7]">
                        Orquestación de corredores activos
                      </span>
                      <span className="font-mono text-xs text-[#93C5FD] tabular-nums">
                        1.412 unidades · ETA optimizado
                      </span>
                    </div>

                    <div className="relative flex-1 rounded-lg border border-white/[0.07] bg-[#0D0D11] p-3">
                      <svg viewBox="0 0 480 175" className="h-full w-full" role="img" aria-label="Secuencia de rutas logísticas">
                        <path
                          d="M 40 135 Q 145 35 255 92 T 440 48"
                          fill="none"
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M 40 135 Q 175 150 280 112 T 440 130"
                          fill="none"
                          stroke="rgba(255,255,255,0.09)"
                          strokeWidth="1.5"
                        />
                        <motion.path
                          d="M 40 135 Q 145 35 255 92 T 440 48"
                          fill="none"
                          stroke="#3B82F6"
                          strokeWidth="2.2"
                          strokeDasharray="10 6"
                          animate={{ strokeDashoffset: isPlaying && !prefersReducedMotion ? [0, -64] : 0 }}
                          transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
                        />
                        {[
                          { x: 40, y: 135, label: 'COR' },
                          { x: 168, y: 74, label: 'ROS' },
                          { x: 280, y: 108, label: 'BUE' },
                          { x: 440, y: 48, label: 'MVD' },
                        ].map((node, idx) => (
                          <g key={node.label}>
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={idx === stepIndex ? 6.5 : 4}
                              fill={idx === stepIndex ? '#3B82F6' : '#E4E4E7'}
                            />
                            <text
                              x={node.x}
                              y={node.y - 12}
                              textAnchor="middle"
                              fill="#A1A1AA"
                              fontSize="10"
                              fontFamily="JetBrains Mono, monospace"
                            >
                              {node.label}
                            </text>
                          </g>
                        ))}
                      </svg>
                    </div>
                  </div>
                )}

                {project.captureType === 'health' && (
                  <div className="flex h-full flex-col justify-between gap-3">
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                      <span className="text-xs font-medium text-[#E4E4E7]">
                        Sincronización de agenda multi-sede
                      </span>
                      <span className="font-mono text-xs text-[#93C5FD] tabular-nums">
                        18 centros · 0 solapamientos
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {HEALTH_SLOTS.map((item, idx) => {
                        const active = idx === stepIndex;
                        return (
                          <motion.div
                            key={item.clinic}
                            animate={{
                              backgroundColor: active ? 'rgba(59, 130, 246, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                              borderColor: active ? 'rgba(59, 130, 246, 0.35)' : 'rgba(255, 255, 255, 0.06)',
                            }}
                            className="grid grid-cols-4 items-center gap-2 rounded-md border px-3 py-2 text-[11px]"
                          >
                            <span className="font-medium text-white">{item.clinic}</span>
                            <span className="truncate text-[#A1A1AA]">{item.doctor}</span>
                            <span className="font-mono text-[#D4D4D8] tabular-nums">{item.slot}</span>
                            <span className={`text-right font-mono ${active ? 'text-[#93C5FD]' : 'text-[#71717A]'}`}>
                              {active ? 'Actualizado' : item.status}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {project.captureType === 'commerce' && (
                  <div className="flex h-full flex-col justify-between gap-3">
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                      <span className="text-xs font-medium text-[#E4E4E7]">
                        Reserva atómica de stock multi-depósito
                      </span>
                      <span className="font-mono text-xs text-[#93C5FD] tabular-nums">
                        {840 + stepIndex * 18} pedidos/min
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {COMMERCE_ORDERS.map((row, idx) => {
                        const active = idx === stepIndex;
                        return (
                          <motion.div
                            key={row.sku}
                            animate={{
                              backgroundColor: active ? 'rgba(59, 130, 246, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                              borderColor: active ? 'rgba(59, 130, 246, 0.35)' : 'rgba(255, 255, 255, 0.06)',
                            }}
                            className="grid grid-cols-5 items-center gap-2 rounded-md border px-3 py-2 font-mono text-[11px] tabular-nums"
                          >
                            <span className="text-white">{row.sku}</span>
                            <span className="col-span-2 truncate font-sans text-[#A1A1AA]">{row.item}</span>
                            <span className="text-right text-[#E4E4E7]">
                              {row.wh1 + row.wh2 + row.wh3 - (active ? 24 : 0)} u.
                            </span>
                            <span className={`text-right ${active ? 'text-[#93C5FD]' : 'text-[#71717A]'}`}>
                              {row.state}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Playback scrubber bar */}
              {!compact && (
                <div className="mt-3 flex items-center gap-3 border-t border-white/[0.08] pt-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pausar secuencia' : 'Reproducir secuencia'}
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/[0.12] bg-white/[0.04] text-white transition-colors hover:bg-white/[0.1] cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  </button>
                  <div className="flex flex-1 items-center gap-1.5" aria-hidden="true">
                    {[0, 1, 2, 3].map((dot) => (
                      <div key={dot} className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.1]">
                        <motion.div
                          animate={{
                            scaleX: dot < stepIndex ? 1 : dot === stepIndex ? 1 : 0,
                          }}
                          transition={{ duration: 0.35 }}
                          className="h-full origin-left bg-[#3B82F6]"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
                    0{stepIndex + 1} / 04
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
