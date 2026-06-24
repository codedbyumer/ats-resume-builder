import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export const exportToPDF = async (resume) => {
  const element = document.getElementById("resume-preview");
  if (!element) {
    alert("Please open Preview first, then export.");
    return;
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
    });

    const imgData = canvas.toDataURL("image/jpeg", 0.95);
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;

    pdf.addImage(imgData, "JPEG", imgX, 0, imgWidth * ratio, imgHeight * ratio);

    const fileName = `${resume?.personalInfo?.name || "resume"}_${resume?.template || "modern"}.pdf`
      .replace(/\s+/g, "_")
      .toLowerCase();

    pdf.save(fileName);
  } catch (err) {
    console.error("PDF export failed:", err);
    alert("PDF export failed. Make sure Preview is open.");
  }
};
