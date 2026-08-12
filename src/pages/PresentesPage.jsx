import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Download, FileText, ChevronDown, Sparkles, X } from 'lucide-react';

export function PresentesPage() {
  const bonusPDFs = [
    {
      titulo: 'Suero de la Delgadez — Tés',
      descricao: 'La receta completa de los tés',
      arquivo: '/presentes/soro-da-magreza-chas.pdf',
    },
    {
      titulo: '20 Shakes Adelgazantes',
      descricao: 'Batidos prácticos para el día a día',
      arquivo: '/presentes/shakes-emagrecedores.pdf',
    },
    {
      titulo: '20 Recetas Detox',
      descricao: 'Para deshinchar y desintoxicar',
      arquivo: '/presentes/receitas-detox.pdf',
    },
    {
      titulo: '40 Postres',
      descricao: 'Que aceleran el metabolismo',
      arquivo: '/presentes/sobremesas-metabolismo.pdf',
    },
    {
      titulo: 'Consejos para Acelerar Resultados',
      descricao: 'Acelera tus resultados',
      arquivo: '/presentes/dicas-acelerar-resultado.pdf',
    },
  ];

  const receitasList = [
    'Agua de Berenjena con Limón',
    'Smoothie de Zanahoria y Jengibre',
    'Smoothie de Plátano Verde y Canela',
    'Jugo de Remolacha y Naranja',
    'Jugo de Sandía y Menta',
    'Agua de Pepino y Menta',
    'Jugo de Piña y Cúrcuma',
    'Jugo de Uva y Canela',
    'Jugo de Fresa y Chía',
    'Limonada de Jengibre y Menta',
    'Batido de Papaya y Linaza',
    'Batido de Remolacha y Manzana',
    'Smoothie de Maracuyá y Avena',
    'Jugo de Zanahoria y Naranja',
  ].map((titulo, idx) => ({
    titulo,
    arquivo: `/materiais/receitas/receita-${String(idx + 1).padStart(2, '0')}.html`,
  }));

  const rituaisList = [
    'Activar la Circulación',
    'Deshinchar',
    'Aliviar Dolores',
    'Estimular el Intestino',
    'Adelgazamiento',
  ].map((titulo, idx) => ({
    titulo,
    arquivo: `/materiais/rituais/rituais-${String(idx + 1).padStart(2, '0')}.html`,
  }));

  const protocolosList = [
    { titulo: 'Mañana', arquivo: '/materiais/protocolos/protocolo-01-manha.html' },
    { titulo: 'Noche', arquivo: '/materiais/protocolos/protocolo-02-noite.html' },
    { titulo: 'Fiesta / Evento', arquivo: '/materiais/protocolos/protocolo-03-festa.html' },
    { titulo: 'Viaje', arquivo: '/materiais/protocolos/protocolo-04-viagem.html' },
    { titulo: 'Visitas', arquivo: '/materiais/protocolos/protocolo-05-visita.html' },
    { titulo: 'Pereza y Cansancio', arquivo: '/materiais/protocolos/protocolo-06-preguica-cansaco.html' },
    { titulo: 'Comida en Portaviandas / Marmita', arquivo: '/materiais/protocolos/protocolo-07-marmita.html' },
    { titulo: 'Fin de Semana', arquivo: '/materiais/protocolos/protocolo-08-fim-de-semana.html' },
    { titulo: 'SPM y Ciclo Femenino', arquivo: '/materiais/protocolos/protocolo-09-tpm-ciclo.html' },
    { titulo: 'Estrés y Ansiedad', arquivo: '/materiais/protocolos/protocolo-10-estresse-ansiedade.html' },
  ];

  const [openSection, setOpenSection] = useState(null);
  const [activeHtmlUrl, setActiveHtmlUrl] = useState(null);
  const [activeTitle, setActiveTitle] = useState('');

  const openMaterial = (url, title) => {
    setActiveHtmlUrl(url);
    setActiveTitle(title);
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-gradient-creme pb-24">
      <Header title="Regalos & Bonos" />

      <main className="flex-1 px-4 pb-12 pt-5 space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1C2541]">Tus Bonos Exclusivos</h1>
          <p className="mt-1 text-xs text-ink-muted">
            Tus bonos para descargar y consultar cuando quieras.
          </p>
        </div>

        {/* Section: Download PDFs */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-dourado-600 px-1">
            Archivos para Descargar (PDF)
          </h2>
          {bonusPDFs.map((pdf) => (
            <a
              key={pdf.arquivo}
              href={pdf.arquivo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-[18px] border border-dourado-600/15 bg-creme-50 p-3.5 shadow-sm transition hover:border-dourado-500 active:scale-98"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-dourado-500/14 text-dourado-600">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-tight text-[#1C2541]">{pdf.titulo}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{pdf.descricao}</p>
              </div>
              <Download className="h-5 w-5 text-dourado-600 shrink-0" />
            </a>
          ))}
        </div>

        {/* Section: Exclusive Materials Accordions */}
        <div className="space-y-3 pt-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-dourado-600 px-1">
            Materiales Complementarios
          </h2>

          {/* Protocolos */}
          <MaterialGroup
            title="Protocolos para Imprevistos"
            count={protocolosList.length}
            isOpen={openSection === 'protocolos'}
            onToggle={() => setOpenSection(openSection === 'protocolos' ? null : 'protocolos')}
            items={protocolosList}
            onSelect={openMaterial}
          />

          {/* Receitas */}
          <MaterialGroup
            title="Recetas Exclusivas Poderosas"
            count={receitasList.length}
            isOpen={openSection === 'receitas'}
            onToggle={() => setOpenSection(openSection === 'receitas' ? null : 'receitas')}
            items={receitasList}
            onSelect={openMaterial}
          />

          {/* Rituais */}
          <MaterialGroup
            title="Rituales de 7 Minutos"
            count={rituaisList.length}
            isOpen={openSection === 'rituais'}
            onToggle={() => setOpenSection(openSection === 'rituais' ? null : 'rituais')}
            items={rituaisList}
            onSelect={openMaterial}
          />
        </div>
      </main>

      {/* HTML Material Modal */}
      {activeHtmlUrl && (
        <div className="fixed inset-0 z-50 flex justify-center bg-[#0B132B]/70 backdrop-blur-sm animate-fadeIn">
          <div className="flex h-full w-full max-w-md flex-col bg-creme-50 shadow-2xl">
            <header className="sticky top-0 z-20 flex items-center justify-between border-b border-dourado-600/15 bg-creme-50/90 px-4 py-3 backdrop-blur-md">
              <span className="font-semibold text-sm text-[#1C2541] truncate max-w-[240px]">
                {activeTitle}
              </span>
              <button
                onClick={() => setActiveHtmlUrl(null)}
                className="grid h-8 w-8 place-items-center rounded-xl border border-dourado-600/20 bg-creme-100 text-[#1C2541] shadow-sm transition active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="relative flex-1 overflow-hidden">
              <iframe src={activeHtmlUrl} title={activeTitle} className="h-full w-full border-0" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MaterialGroup({ title, count, isOpen, onToggle, items, onSelect }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-dourado-600/20 bg-creme-50 shadow-sm">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between p-4 text-left active:bg-creme-200"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[13px] bg-dourado-500/14 text-dourado-600">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight text-[#1C2541]">{title}</p>
            <p className="mt-0.5 text-xs text-ink-muted">{count} elementos · toca para ver</p>
          </div>
        </div>
        <ChevronDown
          className={`h-5 w-5 text-[#293B5F] transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="border-t border-dourado-600/10 px-3 pb-3 pt-1 space-y-1 bg-white/40">
          {items.map((item) => (
            <button
              key={item.arquivo}
              onClick={() => onSelect(item.arquivo, item.titulo)}
              className="flex w-full items-center justify-between rounded-xl p-2.5 text-left text-xs font-semibold text-[#1C2541] hover:bg-creme-100 transition active:scale-98"
            >
              <span>{item.titulo}</span>
              <span className="text-[11px] font-medium text-dourado-600">Abrir →</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
