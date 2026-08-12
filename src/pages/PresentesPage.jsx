import React from 'react';
import { Header } from '../components/Header';
import { Download, FileText } from 'lucide-react';

export function PresentesPage() {
  const bonusPDFs = [
    {
      titulo: 'Guía Completa — 8 Tés Funcionales',
      descricao: 'La receta completa de los tés funcionales',
      arquivo: '/presentes/Guia-Completa-8-Tes-Funcionales-ES.pdf',
    },
    {
      titulo: '20 Batidos para Adelgazar',
      descricao: 'Batidos prácticos para el día a día',
      arquivo: '/presentes/20-Batidos-para-Adelgazar-ES.pdf',
    },
    {
      titulo: '20 Recetas Detox',
      descricao: 'Para deshinchar y desintoxicar',
      arquivo: '/presentes/20-Recetas-Detox-ES.pdf',
    },
    {
      titulo: '40 Postres que Aceleran el Metabolismo',
      descricao: 'Postres deliciosos que aceleran el metabolismo',
      arquivo: '/presentes/40-Postres-que-Aceleran-el-Metabolismo-ES.pdf',
    },
    {
      titulo: 'Consejos para Acelerar Resultados',
      descricao: 'Acelera tus resultados de forma práctica',
      arquivo: '/presentes/Consejos-para-Acelerar-Resultados-ES.pdf',
    },
  ];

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
      </main>
    </div>
  );
}

