"use client";

import React, { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function ToothChart() {
  const [selectedTeeth, setSelectedTeeth] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    address: "",
    phone: "+998",
    disease: "",
  });
  const chartRef = useRef(null);

  const toggleTooth = (num) => {
    setSelectedTeeth((prev) =>
      prev.includes(num) ? prev.filter((t) => t !== num) : [...prev, num]
    );
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ PDF yaratish
  const saveAsPDF = async () => {
    const element = chartRef.current;

    // ❗️html2canvas fonni oq qilib beradi (rang muammosi bo‘lmasin)
    const canvas = await html2canvas(element, {
      backgroundColor: "#ffffff",
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();

    // ✅ Rasmni kattaligini moslashtiramiz
    const imgWidth =100;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const x = (pageWidth - imgWidth) / 2;
    const y = 70;

    pdf.setFontSize(14);
    pdf.text(" Tooth Chart", 10, 15);
    pdf.setFontSize(11);
    pdf.text(`Name: ${formData.name || "-"}`, 10, 25);
    pdf.text(`Surname: ${formData.surname || "-"}`, 10, 33);
    pdf.text(`Address: ${formData.address || "-"}`, 10, 41);
    pdf.text(`Phone: ${formData.phone || "-"}`, 10, 49);
    pdf.text(`Disease: ${formData.disease || "-"}`, 10, 57);

    pdf.addImage(imgData, "PNG", x, y, imgWidth, imgHeight);
    pdf.text(
      `Selected Teeth: ${selectedTeeth.join(", ") || "None selected"}`,
      10,
      y + imgHeight + 15
    );

    pdf.save("tooth-chart.pdf");

    // 🔄 Tozalash
    setFormData({
      name: "",
      surname: "",
      address: "",
      phone: "+998",
      disease: "",
    });
    setSelectedTeeth([]);
  };

  const ToothButton = ({ num }) => (
    <button
      onClick={() => toggleTooth(num)}
      className={`w-7 h-7 rounded text-xs font-medium border ${
        selectedTeeth.includes(num)
          ? "bg-[#000000] text-[#ffffff]"
          : "bg-[#d9d9d9]"
      }`}
    >
      {num}
    </button>
  );

  return (
    <div className="flex flex-col items-center justify-center p-4 space-y-4">
      <h2 className="text-xl font-semibold mb-2">🦷 Tooth Chart</h2>

      {/* 📝 Forma */}
      <div className="w-full max-w-md bg-[#f5f5f5] p-4 rounded-lg shadow">
        <label className="block mb-2 text-sm font-medium">Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-3"
        />
        <label className="block mb-2 text-sm font-medium">Surname:</label>
        <input
          type="text"
          name="surname"
          value={formData.surname}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-3"
        />
        <label className="block mb-2 text-sm font-medium">Address:</label>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-3"
        />
        <label className="block mb-2 text-sm font-medium">Phone:</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-3"
        />
        <label className="block mb-2 text-sm font-medium">Disease:</label>
        <textarea
          name="disease"
          value={formData.disease}
          onChange={handleChange}
          className="w-full p-2 border rounded h-24"
        />
      </div>

      {/* 🦷 Diagramma */}
      <div ref={chartRef} className="flex flex-col items-center space-y-2">
        {/* Yuqori 16ta */}
        <div className="flex flex-wrap justify-center gap-1 w-[280px]">
          <ToothButton num={1} />
          <ToothButton num={2} />
          <ToothButton num={3} />
          <ToothButton num={4} />
          <ToothButton num={5} />
          <ToothButton num={6} />
          <ToothButton num={7} />
          <ToothButton num={8} />
          <ToothButton num={9} />
          <ToothButton num={10} />
          <ToothButton num={11} />
          <ToothButton num={12} />
          <ToothButton num={13} />
          <ToothButton num={14} />
          <ToothButton num={15} />
          <ToothButton num={16} />
        </div>

        <img
          src="/tooth-chart.jpg"
          alt="Tooth Diagram"
          className="w-[260px] rounded-lg shadow-md"
        />

        {/* Pastki 16ta */}
        <div className="flex flex-wrap justify-center gap-1 w-[280px]">
          <ToothButton num={17} />
          <ToothButton num={18} />
          <ToothButton num={19} />
          <ToothButton num={20} />
          <ToothButton num={21} />
          <ToothButton num={22} />
          <ToothButton num={23} />
          <ToothButton num={24} />
          <ToothButton num={25} />
          <ToothButton num={26} />
          <ToothButton num={27} />
          <ToothButton num={28} />
          <ToothButton num={29} />
          <ToothButton num={30} />
          <ToothButton num={31} />
          <ToothButton num={32} />
        </div>
      </div>

      <div className="text-sm text-center">
        <p className="font-medium">Selected Teeth:</p>
        <p>{selectedTeeth.join(", ") || "None selected"}</p>
      </div>

      <button
        onClick={saveAsPDF}
        className="mt-4 bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-4 py-2 rounded-lg transition-all"
      >
        Save as PDF
      </button>
    </div>
  );
}
