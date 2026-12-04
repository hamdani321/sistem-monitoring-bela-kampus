import { Kelas } from "@/modules/models/kelas";
import { Mahasiswa } from "@/modules/models/mahasiswa";
import { DownloadReport, Portal } from "@/modules/models/portal";
import { Prodi } from "@/modules/models/prodi";
import { Registrasi } from "@/modules/models/registrasi";
import { Sekolah } from "@/modules/models/sekolah";
import { RegistrasiPortal } from "@/modules/types/registrasi-portal";
import { ReportKegiatanPayload } from "@/modules/types/report-kegiatan-payload";
export async function getPortal() {
  return await fetch(`${import.meta.env.VITE_API_URL}portal`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
}

interface DetailPortalAPIResponse {
  success: boolean;
  message: string;
  data: {
    mahasiswa: Mahasiswa[];
    portal: Portal;
    sekolah: Sekolah[];
    kelas: Kelas[];
    prodi: Prodi[];
  };
}

export async function getPortalById(id: string) {
  const response = await fetch(`${import.meta.env.VITE_API_URL}portal/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  const responseBody = await response.json();
  return responseBody as DetailPortalAPIResponse;
}

export async function getPortalByIdForRegistration(id: string | undefined) {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}portal/registrasi/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  const responseBody = await response.json();
  return responseBody;
}

export async function createPortal({
  tahunAjar,
  waktuMulai,
  waktuSelesai,
}: {
  tahunAjar: string;
  waktuMulai: string;
  waktuSelesai: string;
}) {
  const portal: Portal = {
    id: "",
    tahun_ajaran_id: tahunAjar,
    waktu_mulai: waktuMulai,
    waktu_selesai: waktuSelesai,
    tahun_ajaran: null,
    status: "AKTIF",
  };

  const response = await fetch(`${import.meta.env.VITE_API_URL}portal`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify(portal),
  });

  const responseBody = await response.json();
  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
}

export async function registrasiPortal(dataRegistrasi: RegistrasiPortal) {
  const response = await fetch(`${import.meta.env.VITE_API_URL}registrasi`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "content-Type": "application/json",
    },
    body: JSON.stringify(dataRegistrasi),
  });
  return response;
}

class ReportKegiatanResponse {
  message: string = "";
  data: Registrasi | null = null;
}

export async function getRegistrasi(
  registrasiId: string | undefined
): Promise<ReportKegiatanResponse | null> {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}registrasi-anggota/${registrasiId}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  const responseBody: ReportKegiatanResponse = await response.json();

  return responseBody;
}

export async function createReportKegiatan(
  payloadReportKegiatan: ReportKegiatanPayload
) {
  const formData: FormData = new FormData();
  formData.append("nama_pic", payloadReportKegiatan.nama_pic);
  formData.append("nomor_hp_pic", payloadReportKegiatan.nomor_hp_pic);
  payloadReportKegiatan.foto?.forEach((item) => {
    formData.append("foto[]", item);
  });

  formData.append("video", payloadReportKegiatan.link_video);
  formData.append("deskripsi", payloadReportKegiatan.deskripsi);
  formData.append("registrasi_id", String(payloadReportKegiatan.registrasi_id));

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}report-kegiatan`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: formData,
    }
  );

  const responseBody = await response.json();
  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
  // if (response.ok) {
  //   Swal.fire({
  //     title: "Sukses!",
  //     text: "Berhasil simpan data report!",
  //     icon: "success",
  //   });
  // } else {
  //   Swal.fire({
  //     title: "Oops!",
  //     text: "Gagal simpan data report!",
  //     icon: "error",
  //   });
  // }
}

export async function downloadDataPortal(payload: DownloadReport) {
  // const response = await fetch(
  //   `${import.meta.env.VITE_API_URL}portal/download`,
  //   {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //       Authorization: `Bearer ${localStorage.getItem("token")}`,
  //     },
  //     body: JSON.stringify(payload),
  //   }
  // );
  // const responseBody = await response.json();
  // console.log(responseBody);
}
