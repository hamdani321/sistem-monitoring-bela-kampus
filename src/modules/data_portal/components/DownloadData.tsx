import { useState } from "react";

const kelasList = [
  { id: "1", nama: "RPL TPS 2025" },
  { id: "2", nama: "RPL TPS 2026" },
];

const prodiList = [
  { id: "11", nama: "Manajemen Informatika" },
  { id: "12", nama: "Teknik Informatika" },
];

const tahunAjaranList = [
  { id: "1", nama: "2025/2026 Ganjil" },
  { id: "2", nama: "2025/2026 Genap" },
];

export default function DownloadData() {
  const [kelasId, setKelasId] = useState("");
  const [prodiId, setProdiId] = useState("");
  const [tahunAjaranId, setTahunAjaranId] = useState("");

  const handleDownload = () => {
    const params = new URLSearchParams({
      kelas_id: kelasId,
      prodi_id: prodiId,
      tahun_ajaran_id: tahunAjaranId,
    });

    window.location.href = `/mahasiswa/export?${params.toString()}`;
  };

  return (
    // <div className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">
        <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="size-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v3h16v-3"
            />
          </svg>
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800">
            Download Data Mahasiswa
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            Pilih data yang ingin kamu unduh
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Kelas */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Kelas
          </label>

          <select
            value={kelasId}
            onChange={(e) => setKelasId(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
          >
            <option value="">Pilih kelas</option>
            {kelasList.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nama}
              </option>
            ))}
          </select>
        </div>

        {/* Prodi */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Program Studi
          </label>

          <select
            value={prodiId}
            onChange={(e) => setProdiId(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
          >
            <option value="">Pilih program studi</option>
            {prodiList.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nama}
              </option>
            ))}
          </select>
        </div>

        {/* Tahun Ajaran */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Tahun Ajaran
          </label>

          <select
            value={tahunAjaranId}
            onChange={(e) => setTahunAjaranId(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
          >
            <option value="">Pilih tahun ajaran</option>
            {tahunAjaranList.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nama}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col justify-between gap-3 border-t border-gray-100 bg-gray-50/70 px-5 py-4 sm:flex-row sm:items-center">
        <p className="text-xs text-gray-500">
          <span className="font-medium text-gray-700">Format:</span> Excel
          (.xlsx)
        </p>

        <button
          type="button"
          onClick={handleDownload}
          disabled={!kelasId || !prodiId || !tahunAjaranId}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="size-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v3h16v-3"
            />
          </svg>
          Download Excel
        </button>
      </div>
    </div>
    // </div>
  );
}
