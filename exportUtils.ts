import jsPDF from 'jspdf';

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    }
  } catch (err) {
    console.error('Failed to copy text: ', err);
    return false;
  }
}

export function downloadTextFile(filename: string, content: string, fileType = 'text/markdown') {
  const blob = new Blob([content], { type: `${fileType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadPdfDocument(filename: string, title: string, badgeText: string, markdownContent: string) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const maxLineWidth = pageWidth - margin * 2;
  let cursorY = 20;

  // Header Banner
  doc.setFillColor(79, 70, 229); // Indigo 600
  doc.rect(0, 0, pageWidth, 12, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('STUDYFORGE AI • OFFLINE STUDY DOCUMENT', margin, 8);

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  const todayStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  doc.text(todayStr, pageWidth - margin, 8, { align: 'right' });

  // Badge Tag
  cursorY += 4;
  const badgeWidth = Math.max(30, doc.getTextWidth(badgeText.toUpperCase()) + 10);
  doc.setFillColor(238, 242, 255); // Indigo 50
  doc.setDrawColor(199, 210, 254); // Indigo 200
  doc.roundedRect(margin, cursorY, badgeWidth, 6, 1.5, 1.5, 'FD');

  doc.setTextColor(67, 56, 202); // Indigo 700
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.text(badgeText.toUpperCase(), margin + badgeWidth / 2, cursorY + 4, { align: 'center' });

  // Document Title
  cursorY += 12;
  doc.setTextColor(15, 23, 42); // Slate 900
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  const titleLines = doc.splitTextToSize(title, maxLineWidth);
  doc.text(titleLines, margin, cursorY);
  cursorY += titleLines.length * 7 + 4;

  // Divider Line
  doc.setDrawColor(226, 232, 240); // Slate 200
  doc.setLineWidth(0.4);
  doc.line(margin, cursorY, pageWidth - margin, cursorY);
  cursorY += 8;

  const checkAddPage = (neededHeight: number) => {
    if (cursorY + neededHeight > pageHeight - margin - 10) {
      doc.addPage();
      cursorY = 18;

      // Header Banner on sub-pages
      doc.setFillColor(79, 70, 229);
      doc.rect(0, 0, pageWidth, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.text(`STUDYFORGE AI • ${title.slice(0, 40)}${title.length > 40 ? '...' : ''}`, margin, 5.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(51, 65, 85);
    }
  };

  // Content rendering
  const rawLines = markdownContent.split('\n');

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i].trim();
    if (!line) {
      cursorY += 3;
      continue;
    }

    if (line.startsWith('# ')) {
      checkAddPage(12);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(15, 23, 42);
      const text = line.replace(/^#\s+/, '');
      const lines = doc.splitTextToSize(text, maxLineWidth);
      doc.text(lines, margin, cursorY);
      cursorY += lines.length * 6 + 3;
    } else if (line.startsWith('## ')) {
      checkAddPage(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(67, 56, 202); // Indigo 700
      const text = line.replace(/^##\s+/, '');
      const lines = doc.splitTextToSize(text, maxLineWidth);
      doc.text(lines, margin, cursorY);
      cursorY += lines.length * 5.5 + 3;
    } else if (line.startsWith('### ')) {
      checkAddPage(8);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(30, 41, 59);
      const text = line.replace(/^###\s+/, '');
      const lines = doc.splitTextToSize(text, maxLineWidth);
      doc.text(lines, margin, cursorY);
      cursorY += lines.length * 5 + 2;
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      checkAddPage(6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      const text = line.replace(/^[-*]\s+/, '').replace(/\*\*/g, '');
      const lines = doc.splitTextToSize(`• ${text}`, maxLineWidth - 4);
      doc.text(lines, margin + 3, cursorY);
      cursorY += lines.length * 4.8 + 1.5;
    } else if (line.startsWith('---')) {
      checkAddPage(6);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.2);
      doc.line(margin, cursorY, pageWidth - margin, cursorY);
      cursorY += 4;
    } else {
      checkAddPage(6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      const text = line.replace(/\*\*/g, '');
      const lines = doc.splitTextToSize(text, maxLineWidth);
      doc.text(lines, margin, cursorY);
      cursorY += lines.length * 4.8 + 2;
    }
  }

  // Footer with page numbering
  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page++) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(148, 163, 184); // Slate 400
    doc.text(
      `Page ${page} of ${totalPages} • Generated by StudyForge AI for Offline Study`,
      pageWidth / 2,
      pageHeight - 8,
      { align: 'center' }
    );
  }

  doc.save(filename);
}

export function formatExplanationAsMarkdown(data: any): string {
  if (!data) return '';
  return `# StudyForge AI Explanation: ${data.topic || 'Concept'}

## 💡 Simple Explanation
${data.simpleExplanation || ''}

## 🌍 Real-Life Analogy & Example
${data.realLifeExample || ''}

## 🔑 Key Points
${(data.keyPoints || []).map((p: string) => `- ${p}`).join('\n')}

## ⚠️ Common Mistakes to Avoid
${(data.commonMistakes || []).map((m: string) => `- ${m}`).join('\n')}

## ⚡ Quick Revision Tips
${(data.quickRevisionTips || []).map((t: string) => `- ${t}`).join('\n')}
`;
}

export function formatSummaryAsMarkdown(data: any): string {
  if (!data) return '';
  return `# StudyForge AI Notes Summary: ${data.title || 'Summary'}

## 📝 High-Level Summary
${data.summary || ''}

## 🎯 Core Concepts & Key Points
${(data.keyPoints || []).map((p: string) => `- ${p}`).join('\n')}

## 📖 Important Definitions
${(data.importantDefinitions || []).map((d: any) => `- **${d.term}**: ${d.definition}`).join('\n')}

## 📐 Formulas & Rules
${(data.importantFormulas || []).map((f: any) => `- **${f.name}**: \`${f.formula}\` - ${f.explanation}`).join('\n')}

## ⚡ Final Revision Notes
${(data.finalRevisionNotes || []).map((r: string) => `- ${r}`).join('\n')}
`;
}

export function formatQuizAsMarkdown(data: any): string {
  if (!data) return '';
  let md = `# StudyForge AI Quiz: ${data.quizTitle || 'Practice Quiz'}
Difficulty: ${data.difficulty || 'Medium'}

`;
  (data.questions || []).forEach((q: any, index: number) => {
    md += `### Q${index + 1}: ${q.question}\n`;
    q.options.forEach((opt: string, optIdx: number) => {
      const letter = String.fromCharCode(65 + optIdx);
      const isCorrect = optIdx === q.correctAnswerIndex ? ' (Correct Answer)' : '';
      md += `${letter}. ${opt}${isCorrect}\n`;
    });
    md += `\n**Explanation**: ${q.explanation}\n\n---\n\n`;
  });
  return md;
}

export function formatStudyPlanAsMarkdown(data: any): string {
  if (!data) return '';
  let md = `# StudyForge AI Study Plan: ${data.planTitle || 'Schedule'}
Exam Date: ${data.examDate} | Daily Hours: ${data.dailyHours} hrs/day

## 🎯 Overview
${data.overview || ''}

## 📅 Day-by-Day Schedule
`;
  (data.dailySchedule || []).forEach((day: any) => {
    md += `### Day ${day.dayNumber}: ${day.title} (${day.estimatedHours} hrs)
**Topics:** ${day.topicsToCover.join(', ')}
**Action Items:**
${day.actionItems.map((a: string) => `- ${a}`).join('\n')}

`;
  });

  md += `## 🔄 Dedicated Revision Days\n${(data.revisionDays || []).map((r: string) => `- ${r}`).join('\n')}\n\n`;
  md += `## ✍️ Practice Quiz Days\n${(data.practiceQuizDays || []).map((p: string) => `- ${p}`).join('\n')}\n\n`;
  md += `## 🚀 Final Revision Strategy\n${data.finalRevisionStrategy || ''}\n`;

  return md;
}

export function formatHistoryItemAsMarkdown(item: {
  actionType: string;
  title?: string;
  response: any;
}): string {
  if (!item || !item.response) return '';
  if (typeof item.response === 'string') return item.response;

  const action = (item.actionType || '').toLowerCase();
  if (action.includes('explain')) {
    return formatExplanationAsMarkdown(item.response);
  }
  if (action.includes('summary') || action.includes('summarize')) {
    return formatSummaryAsMarkdown(item.response);
  }
  if (action.includes('quiz')) {
    return formatQuizAsMarkdown(item.response);
  }
  if (action.includes('plan')) {
    return formatStudyPlanAsMarkdown(item.response);
  }

  return JSON.stringify(item.response, null, 2);
}
