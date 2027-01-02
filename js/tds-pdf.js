/* Pure client-side PDF 1.4 Technical Data Sheet generator (zero external dependencies) */
window.SterilinesPDF = (() => {
  const escPDF = str => String(str)
    .replace(/[^\x20-\x7E]/g, c => (c === "₹" ? "Rs." : c === "±" ? "+/-" : c === "°" ? " deg" : c === "–" || c === "—" ? "-" : " "))
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");

  const wrap = (text, maxChars = 84) => {
    const words = String(text).split(/\s+/), lines = [];
    let cur = "";
    for (const w of words) {
      if ((cur + " " + w).trim().length > maxChars) {
        if (cur) lines.push(cur);
        cur = w;
      } else cur = (cur ? cur + " " : "") + w;
    }
    if (cur) lines.push(cur);
    return lines;
  };

  function downloadTDS(p, calcInfo) {
    const commands = [];
    const textAt = (x, y, font, size, color, txt) => {
      commands.push(`BT /${font} ${size} Tf ${color} rg ${x} ${y} Td (${escPDF(txt)}) Tj ET`);
    };
    const rect = (x, y, w, h, fill) => {
      commands.push(`${fill} rg ${x} ${y} ${w} ${h} re f`);
    };

    // Header band
    rect(0, 760, 595, 82, "0.04 0.12 0.36");
    rect(0, 756, 595, 4, "0.81 0.07 0.13");
    textAt(42, 804, "F2", 20, "1 1 1", "STERILINES PRODUCTION PRIVATE LIMITED");
    textAt(42, 782, "F1", 10, "0.85 0.90 0.98", "TECHNICAL DATA SHEET (TDS)  |  Sterile Spaces, Better Tomorrow");

    // Product title & code
    textAt(42, 722, "F2", 16, "0.04 0.12 0.36", `${p.code} - ${p.name}`);
    textAt(42, 703, "F1", 10, "0.81 0.07 0.13", `Range: ${p.range}   |   Category: ${p.categoryCode} ${p.category}   |   Packs: ${p.packs.join(", ")}`);

    // Divider
    rect(42, 690, 511, 1, "0.82 0.85 0.91");

    let y = 668;
    const section = (title, bodyLines) => {
      textAt(42, y, "F2", 11, "0.04 0.12 0.36", title.toUpperCase());
      y -= 16;
      for (const line of bodyLines) {
        textAt(42, y, "F1", 10, "0.18 0.22 0.33", line);
        y -= 14;
      }
      y -= 10;
    };

    section("1. Product Description", wrap(p.shortDesc, 88));

    section("2. Dilution & Cost-in-Use Summary", [
      `Standard Dilution Ratio: ${p.dilutionLabel} (${p.dilutionParts > 1 ? "1 part concentrate to " + p.dilutionParts + " parts water" : "Ready-to-Use"})`,
      `Standard List Price: Rs. ${p.listPricePerLitre.toLocaleString("en-IN")} / ${p.unit} (Demo reference)`,
      calcInfo ? `Estimated True Cost-in-Use: Rs. ${calcInfo.costPerLitre} / Ready Litre (${calcInfo.packLabel})` : `Estimated True Cost-in-Use: Rs. ${(p.listPricePerLitre / Math.max(1, p.dilutionParts)).toFixed(2)} / Ready Litre`
    ]);

    section("3. Technical Specifications", [
      `pH Range (1% Dil.):     ${p.tech.ph}`,
      `Specific Gravity:       ${p.tech.gravity}`,
      `Water Solubility:       ${p.tech.solubility}`,
      `Appearance:             ${p.tech.appearance}`,
      `Shelf Life:             ${p.tech.shelfLife}`
    ]);

    section("4. Application & Training", wrap(p.application, 88));
    section("5. Safety & Compliance", wrap(p.safety, 88));
    section("6. Quality & Manufacturing Standards", [
      "ISO Certified  |  WHO GMP  |  FDA Compliant  |  NON GMO  |  HACCP Compliant  |  Startup India",
      "Manufactured at: Sterilines Production Private Limited, Changodar, Ahmedabad, Gujarat, India."
    ]);

    // Footer
    rect(42, 48, 511, 1, "0.82 0.85 0.91");
    textAt(42, 32, "F1", 9, "0.42 0.46 0.58", `Document generated dynamically for ${p.code}. Specifications are representative demo values.`);

    const stream = commands.join("\n");
    const objects = [
      "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
      "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
      "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
      "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
      "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
      `6 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`
    ];

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    for (const obj of objects) {
      offsets.push(pdf.length);
      pdf += obj;
    }
    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objects.length; i++) {
      pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

    const blob = new Blob([pdf], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Sterilines-${p.code}-TDS.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  return { downloadTDS };
})();
