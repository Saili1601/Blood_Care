// src/pages/Certificate.jsx
import { useEffect, useState } from "react";

const Certificate = () => {
  const [donation, setDonation] = useState(null);

  useEffect(() => {
    const id = localStorage.getItem("lastDonationId");
    if (!id) return;
    const donations = JSON.parse(localStorage.getItem("donations") || "[]");
    const found = donations.find((d) => String(d.id) === String(id));
    setDonation(found || null);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (!donation) return;

    const element = document.getElementById("certificate-content");
    if (!element) return;

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>BloodCare Certificate - ${donation.name}</title>
<style>
  body {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    background-color: #f5f5f5;
    padding: 40px;
  }
  .certificate {
    max-width: 800px;
    margin: 0 auto;
    border: 2px solid #b00000;
    padding: 24px;
    background: #ffffff;
  }
  .certificate h2 {
    margin-top: 0;
  }
  .signature-line {
    border-bottom: 1px solid #333;
    width: 150px;
    margin-bottom: 4px;
  }
</style>
</head>
<body>
${element.outerHTML}
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `BloodCare-certificate-${donation.name || "donor"}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!donation) {
    return (
      <div className="container py-5">
        <p>No donation record found. Please complete the donation process.</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div
        id="certificate-content"
        className="certificate border p-4 shadow bg-white"
      >
        <h2 className="text-center mb-2">Certificate of Appreciation</h2>
        <p className="text-center text-muted">
          This certificate is proudly presented to
        </p>
        <h3 className="text-center mb-3">{donation.name}</h3>
        <p className="text-center">
          for voluntarily donating <strong>{donation.amount || 350} ml</strong>{" "}
          of <strong>{donation.bloodGroup || "Unknown group"}</strong> blood on{" "}
          <strong>{donation.date}</strong>.
        </p>
        <p className="text-center">
          Your generosity has contributed to saving precious human lives.
        </p>

        <div className="d-flex justify-content-between mt-4">
          <div>
            <div className="signature-line" />
            <small>Authorized Signatory (BloodCare)</small>
          </div>
          <div>
            <div className="signature-line" />
            <small>Hospital / Blood Bank (demo)</small>
          </div>
        </div>
      </div>

      <div className="text-center mt-3 d-flex flex-wrap gap-2 justify-content-center">
        <button className="btn btn-danger" onClick={handlePrint}>
          Print / Save as PDF
        </button>
        <button className="btn btn-outline-danger" onClick={handleDownload}>
          Download Certificate
        </button>
      </div>
    </div>
  );
};

export default Certificate;
