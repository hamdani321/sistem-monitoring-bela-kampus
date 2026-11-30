import { useEffect, useState } from "react";
import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import ComponentPermission from "@/context/ComponentPermission";
import Alert from "@/components/ui/alert/Alert";
import Spinner from "@/components/ui/spinner/Spinner";
import { Link } from "react-router";

import { Portal as DataPortal } from "@/modules/models/portal";
import { Registrasi } from "@/modules/models/registrasi";
import { RegistrasiAnggota } from "@/modules/models/registrasi_anggota";
import { getPortal } from "@/modules/portal/services/portal.service";
import { FormatDate } from "@/modules/utils/date-formatter";

type Status = "aktif" | "akan-datang" | "selesai";

export default function PortalPage() {
  const [portal, setPortal] = useState<DataPortal | null>();
  const [registrasi, setRegistrasi] = useState<Registrasi | null>(null);
  const [anggotaRegistrasi, setAnggotaRegistrasi] =
    useState<RegistrasiAnggota | null>(null);
  const [loading, setLoading] = useState(true);

  const [waktuMulai, setWaktuMulai] = useState<Date>(new Date());
  const [waktuSelesai, setWaktuSelesai] = useState<Date>(new Date());
  const [waktuSekarang, setWaktuSekarang] = useState(Date.now());

  async function fetchDataPortal() {
    try {
      const response = await getPortal();

      if (response.ok) {
        const responseBody = await response.json();

        setWaktuMulai(new Date(responseBody.data.portal.waktu_mulai));
        setWaktuSelesai(new Date(responseBody.data.portal.waktu_selesai));

        setPortal(responseBody.data.portal);
        setRegistrasi(responseBody.data.registrasi);
        setAnggotaRegistrasi(responseBody.data.registrasi_anggota);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDataPortal();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWaktuSekarang(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Status portal
  const status: Status =
    waktuSekarang < waktuMulai.getTime()
      ? "akan-datang"
      : waktuSekarang < waktuSelesai.getTime()
      ? "aktif"
      : "selesai";

  const canRegister = registrasi == null && anggotaRegistrasi == null;
  const isClosed = status === "selesai";

  // Countdown menuju waktu mulai atau selesai
  const targetWaktu =
    status === "akan-datang" ? waktuMulai.getTime() : waktuSelesai.getTime();

  const sisaWaktu = Math.max(0, targetWaktu - waktuSekarang);

  const hari = Math.floor(sisaWaktu / 86400000);
  const jam = Math.floor((sisaWaktu / 3600000) % 24);
  const menit = Math.floor((sisaWaktu / 60000) % 60);
  const detik = Math.floor((sisaWaktu / 1000) % 60);

  const countdown = [
    { label: "Hari", value: hari },
    { label: "Jam", value: jam },
    { label: "Menit", value: menit },
    { label: "Detik", value: detik },
  ];

  const statusConfig = {
    aktif: {
      label: "Sedang Dibuka",
      color: "text-emerald-700 bg-emerald-50 border-emerald-200",
      dot: "bg-emerald-500",
      title: "Pendaftaran sedang berlangsung",
      description: "Segera selesaikan registrasi sebelum periode berakhir.",
      icon: "check",
    },
    "akan-datang": {
      label: "Segera Dibuka",
      color: "text-amber-700 bg-amber-50 border-amber-200",
      dot: "bg-amber-500",
      title: "Pendaftaran belum dimulai",
      description: "Persiapkan dirimu untuk mengikuti program Bela Kampus.",
      icon: "clock",
    },
    selesai: {
      label: "Telah Ditutup",
      color: "text-rose-700 bg-rose-50 border-rose-200",
      dot: "bg-rose-500",
      title: "Periode pendaftaran telah berakhir",
      description:
        "Portal registrasi ini sudah tidak menerima pendaftaran baru.",
      icon: "lock",
    },
  };

  const currentStatus = statusConfig[status];

  return (
    <ComponentCard title="Portal Bela Kampus">
      {loading ? (
        <div className="flex min-h-[350px] flex-col items-center justify-center gap-3">
          <Spinner textColor="text-black" />
          <p className="text-sm text-gray-500">Memuat informasi portal...</p>
        </div>
      ) : portal == null ? (
        /* EMPTY STATE */
        <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-12 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
            <svg
              className="h-8 w-8 text-indigo-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 7V3m8 4V3M3.75 9h16.5M5.25 5.25h13.5A2.25 2.25 0 0 1 21 7.5v12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 19.5v-12a2.25 2.25 0 0 1 2.25-2.25Z"
              />
            </svg>
          </div>

          <h3 className="text-lg font-bold text-gray-800">
            Belum Ada Portal Registrasi
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            Belum ada portal Bela Kampus yang tersedia saat ini. Silakan
            kunjungi kembali halaman ini nanti.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* TOP SECTION */}
          <div className="flex flex-col gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Portal Registrasi Mahasiswa
              </div>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
                Tahun Ajaran {portal.tahun_ajaran?.tahun}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Semester {portal.tahun_ajaran?.jenis} · Program Bela Kampus
              </p>
            </div>

            <div
              className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold ${currentStatus.color}`}
            >
              <span
                className={`h-2 w-2 rounded-full ${currentStatus.dot} ${
                  status === "aktif" ? "animate-pulse" : ""
                }`}
              />
              {currentStatus.label}
            </div>
          </div>

          {/* STATUS INFORMATION */}
          <div className="grid gap-4 lg:grid-cols-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:col-span-3">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  {status === "aktif" ? (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m5 12 4 4L19 6"
                      />
                    </svg>
                  ) : status === "akan-datang" ? (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v6l4 2"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <rect x="5" y="10" width="14" height="11" rx="2" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 10V7a4 4 0 0 1 8 0v3"
                      />
                    </svg>
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-gray-800">
                    {currentStatus.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    {currentStatus.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-500">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 7V3m8 4V3M3.75 9h16.5M5.25 5.25h13.5A2.25 2.25 0 0 1 21 7.5v12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 19.5v-12a2.25 2.25 0 0 1 2.25-2.25Z"
                      />
                    </svg>
                    Tanggal Mulai
                  </div>
                  <p className="text-sm font-semibold text-gray-800">
                    {FormatDate(portal.waktu_mulai)}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-500">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 7V3m8 4V3M3.75 9h16.5M5.25 5.25h13.5A2.25 2.25 0 0 1 21 7.5v12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 19.5v-12a2.25 2.25 0 0 1 2.25-2.25Z"
                      />
                    </svg>
                    Tanggal Selesai
                  </div>
                  <p className="text-sm font-semibold text-gray-800">
                    {FormatDate(portal.waktu_selesai)}
                  </p>
                </div>
              </div>
            </div>

            {/* COUNTDOWN */}
            {(status === "aktif" || status === "akan-datang") && (
              <div className="flex flex-col rounded-2xl bg-blue-500 p-5 text-white lg:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-white">
                      {status === "aktif"
                        ? "WAKTU TERSISA"
                        : "WAKTU MENUJU PEMBUKAAN"}
                    </p>
                    <h3 className="mt-1 text-base font-bold">
                      {status === "aktif"
                        ? "Portal Berakhir Dalam"
                        : "Portal Dibuka Dalam"}
                    </h3>
                  </div>

                  <div className="rounded-lg bg-white/10 p-2">
                    <svg
                      className="h-5 w-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v6l4 2"
                      />
                    </svg>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-4 gap-2">
                  {countdown.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-white/10 px-1 py-3 text-center"
                    >
                      <p className="text-xl font-bold tabular-nums sm:text-2xl">
                        {String(item.value).padStart(2, "0")}
                      </p>
                      <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-white">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-auto pt-5 text-xs leading-5 text-white">
                  {status === "aktif"
                    ? "Pastikan registrasi dan laporan diselesaikan sebelum portal ditutup."
                    : "Persiapkan dirimu sebelum periode registrasi dimulai."}
                </p>
              </div>
            )}
          </div>

          {/* REGISTRATION STATUS */}
          <div>
            {!canRegister ? (
              <Alert
                variant="success"
                title="Registrasi Berhasil!"
                message="Anda sudah terdaftar di portal Bela Kampus ini. Silakan lengkapi laporan kegiatan."
                showLink={false}
                linkHref="/"
                linkText="Learn more"
              />
            ) : status === "aktif" ? (
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m5 12 4 4L19 6"
                  />
                </svg>
                <div>
                  <p className="text-sm font-semibold text-emerald-800">
                    Pendaftaran tersedia!
                  </p>
                  <p className="mt-1 text-sm text-emerald-700">
                    Kamu belum terdaftar. Segera lakukan registrasi.
                  </p>
                </div>
              </div>
            ) : status === "akan-datang" ? (
              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
                <div>
                  <p className="text-sm font-semibold text-amber-800">
                    Registrasi belum dibuka
                  </p>
                  <p className="mt-1 text-sm text-amber-700">
                    Silakan kembali ketika periode pendaftaran dimulai.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4">
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-rose-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8v4m0 4h.01M10.3 3.86 1.82 18.5A2 2 0 0 0 3.55 21h16.9a2 2 0 0 0 1.73-2.5L13.7 3.86a2 2 0 0 0-3.4 0Z"
                  />
                </svg>
                <div>
                  <p className="text-sm font-semibold text-rose-800">
                    Registrasi telah ditutup
                  </p>
                  <p className="mt-1 text-sm text-rose-700">
                    Periode pendaftaran telah berakhir.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ACTION SECTION */}
          <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-800">
                {canRegister ? "Mulai Registrasi" : "Kelola Registrasi"}
              </h3>
              <p className="mt-1 text-xs leading-5 text-gray-500">
                {isClosed
                  ? "Periode registrasi telah berakhir."
                  : status === "akan-datang"
                  ? "Registrasi dapat dilakukan setelah portal dibuka."
                  : canRegister
                  ? "Daftarkan dirimu untuk mengikuti program Bela Kampus."
                  : "Kamu telah terdaftar. Silakan lengkapi laporan kegiatan."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {/* Detail - Admin */}
              <ComponentPermission allowedRoles={["admin"]}>
                <Link to={`/portal/${portal?.id}`}>
                  <Button variant="outline" size="sm">
                    Lihat Detail
                  </Button>
                </Link>
              </ComponentPermission>

              {/* Registrasi atau Report - Mahasiswa */}
              {canRegister ? (
                <ComponentPermission allowedRoles={["mahasiswa"]}>
                  {status === "aktif" && (
                    <Link to={`/portal/registrasi/${portal?.id}`}>
                      <Button size="sm" variant="primary" disabled={isClosed}>
                        Registrasi
                      </Button>
                    </Link>
                  )}
                </ComponentPermission>
              ) : (
                <ComponentPermission allowedRoles={["mahasiswa"]}>
                  <Link
                    to={`/portal/registrasi/${
                      registrasi?.id ?? anggotaRegistrasi?.registrasi_id
                    }/report`}
                  >
                    <Button size="sm" variant="primary">
                      Report
                    </Button>
                  </Link>
                </ComponentPermission>
              )}
            </div>
          </div>
        </div>
      )}
    </ComponentCard>
  );
}
