import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type {
  ActiveDiscipline,
  DashboardStat,
  RecentDocument,
  TeacherReviewView,
} from "@/api/TeacherService";

interface ProfessorReportPayload {
  professorName: string;
  stats: DashboardStat[];
  disciplines: ActiveDiscipline[];
  reviews: TeacherReviewView[];
  documents: RecentDocument[];
}

type JsPDFWithAutoTable = jsPDF & {
  lastAutoTable?: {
    finalY: number;
  };
};

function getNextY(doc: JsPDFWithAutoTable, fallbackY: number): number {
  return (doc.lastAutoTable?.finalY ?? fallbackY) + 12;
}

export function exportProfessorReport({
  professorName,
  stats,
  disciplines,
  reviews,
  documents,
}: ProfessorReportPayload): void {
  const doc = new jsPDF() as JsPDFWithAutoTable;
  const pageWidth = doc.internal.pageSize.getWidth();
  const generatedAt = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  doc.setFillColor(238, 244, 255);
  doc.rect(0, 0, pageWidth, 38, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(0, 74, 198);
  doc.text("AvaliAe", 14, 17);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(17, 24, 39);
  doc.text("Relatório de Desempenho Docente", 14, 25);

  doc.setFontSize(9);
  doc.setTextColor(107, 114, 128);
  doc.text(`Docente: ${professorName}`, 14, 32);
  doc.text(`Emitido em: ${generatedAt}`, pageWidth - 14, 32, {
    align: "right",
  });

  let currentY = 48;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(17, 24, 39);
  doc.text("Resumo Geral", 14, currentY);

  autoTable(doc, {
    startY: currentY + 4,
    head: [["Indicador", "Resultado", "Detalhamento"]],
    body: stats.map((stat) => [
      stat.label,
      `${stat.value}${stat.suffix ? ` ${stat.suffix}` : ""}`,
      stat.subtitle ?? "-",
    ]),
    theme: "grid",
    headStyles: {
      fillColor: [0, 74, 198],
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },
    styles: {
      fontSize: 9,
      cellPadding: 3,
    },
  });

  currentY = getNextY(doc, currentY + 30);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(17, 24, 39);
  doc.text("Disciplinas Ativas", 14, currentY);

  autoTable(doc, {
    startY: currentY + 4,
    head: [["Disciplina", "Avaliações", "Média Geral"]],
    body:
      disciplines.length > 0
        ? disciplines.map((d) => [
            d.name,
            String(d.studentCount),
            `${Number(d.averageRating || 0).toFixed(1)} / 5.0`,
          ])
        : [["Nenhuma disciplina vinculada.", "-", "-"]],
    theme: "striped",
    headStyles: {
      fillColor: [0, 74, 198],
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },
    styles: {
      fontSize: 9,
      cellPadding: 3,
    },
  });

  currentY = getNextY(doc, currentY + 30);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(17, 24, 39);
  doc.text("Avaliações Recentes", 14, currentY);

  autoTable(doc, {
    startY: currentY + 4,
    head: [["Data", "Disciplina", "Geral", "Didática", "Metodologia", "Comentário"]],
    body:
      reviews.length > 0
        ? reviews.map((rev) => {
            const didatica =
              rev.subRatings.find((s) => s.label === "Didática")?.score ?? 0;
            const metodologia =
              rev.subRatings.find((s) => s.label === "Metodologia")?.score ?? 0;

            return [
              rev.date,
              rev.discipline,
              Number(rev.overallRating).toFixed(1),
              Number(didatica).toFixed(1),
              Number(metodologia).toFixed(1),
              rev.content,
            ];
          })
        : [["-", "Nenhuma avaliação recebida.", "-", "-", "-", "-"]],
    theme: "striped",
    headStyles: {
      fillColor: [0, 74, 198],
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },
    columnStyles: {
      5: { cellWidth: 65 },
    },
    styles: {
      fontSize: 8.5,
      cellPadding: 3,
      overflow: "linebreak",
    },
  });

  currentY = getNextY(doc, currentY + 30);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(17, 24, 39);
  doc.text("Documentos Publicados", 14, currentY);

  autoTable(doc, {
    startY: currentY + 4,
    head: [["Título do Material", "Disciplina"]],
    body:
      documents.length > 0
        ? documents.map((item) => [item.fileName, item.disciplineName])
        : [["Nenhum documento publicado.", "-"]],
    theme: "striped",
    headStyles: {
      fillColor: [0, 74, 198],
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },
    styles: {
      fontSize: 9,
      cellPadding: 3,
    },
  });

  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page++) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setTextColor(156, 163, 175);
    doc.text(
      `Página ${page} de ${totalPages} • AvaliAe`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 8,
      { align: "center" },
    );
  }

  const sanitizedName = professorName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
  const fileDate = new Date().toISOString().slice(0, 10);

  doc.save(`relatorio-${sanitizedName}-${fileDate}.pdf`);
}