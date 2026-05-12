"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend,
} from "recharts";
import { exportReport } from "@/services/api";

const MONTHS = ["JAN","FEB","MAR","APR","MEI","JUN","JUL","AGS","SEP","OKT","NOV","DES"];
const TEAM_LABEL = "Pengelolaan Aplikasi";
const TEAM_ROUTE = "pengelolaanaplikasi";

// ── DUMMY DATA ─────────────────────────────────────────────

// Section 1: Rekapitulasi Pendataan Aplikasi Pemprov Jabar
const DUMMY_PENDATAAN = [
  { bulan: "2025", jumlah: 331, profil: 331, repository: 326, pse: 74 },
  { bulan: "JAN",  jumlah: 334, profil: 334, repository: 330, pse: 101 },
  { bulan: "FEB",  jumlah: 334, profil: 333, repository: 332, pse: 194 },
  { bulan: "MAR",  jumlah: 334, profil: 334, repository: 330, pse: 321 },
];

// Section 2: TOT Pengembangan Aplikasi
const DUMMY_TOT_DETAIL = [
  { bulan: "Jan", pd: "DKPP",              aplikasi: "siajip.jabarprov.go.id" },
  { bulan: "Jan", pd: "Biro Perekonomian", aplikasi: "dbhcht.jabarprov.go.id" },
  { bulan: "Jan", pd: "BPBD",              aplikasi: "barata.jabarprov.go.id" },
  { bulan: "Peb", pd: "DKPP",              aplikasi: "siajip.jabarprov.go.id" },
  { bulan: "Peb", pd: "Biro Perekonomian", aplikasi: "dbhcht.jabarprov.go.id" },
  { bulan: "Peb", pd: "BPBD",              aplikasi: "barata.jabarprov.go.id" },
  { bulan: "Peb", pd: "Disparbud",         aplikasi: "siparbud.jabarprov.go.id" },
  { bulan: "Peb", pd: "Biro Adpim",        aplikasi: "eclip.jabarprov.go.id" },
  { bulan: "Mar", pd: "DKPP",              aplikasi: "siajip.jabarprov.go.id" },
  { bulan: "Mar", pd: "Biro Perekonomian", aplikasi: "dbhcht.jabarprov.go.id" },
  { bulan: "Mar", pd: "BPBD",              aplikasi: "barata.jabarprov.go.id" },
  { bulan: "Mar", pd: "Disparbud",         aplikasi: "siparbud.jabarprov.go.id" },
  { bulan: "Mar", pd: "Biro Adpim",        aplikasi: "eclip.jabarprov.go.id" },
];

const DUMMY_TOT_CHART = [
  { bulan: "JAN", jumlahPD: 3, jumlahAplikasi: 3 },
  { bulan: "FEB", jumlahPD: 5, jumlahAplikasi: 5 },
  { bulan: "MAR", jumlahPD: 5, jumlahAplikasi: 5 },
];

const DUMMY_FASILITASI = [
  { label: "JUMLAH PD",       jan: 3, feb: 5, mar: 5 },
  { label: "JUMLAH APLIKASI", jan: 3, feb: 5, mar: 5 },
  { label: "TOTAL",           jan: 3, feb: 5, mar: 5 },
];

// Section 3: Pemetaan Integrasi Aplikasi
const DUMMY_INTEGRASI = [
  { bulan: "JAN", jumlah: 333, peluang: 207, sudah: 113, belum: 94 },
  { bulan: "FEB", jumlah: 333, peluang: 207, sudah: 113, belum: 94 },
  { bulan: "MAR", jumlah: 333, peluang: 207, sudah: 113, belum: 94 },
];

// Section 4: Layanan di Luar Pemprov
const DUMMY_LAYANAN_LUAR = [
  { pd: "APP",             layanan: "Sistem Informasi Pengujian dan Sertifikasi Pangan" },
  { pd: "Biro Perekonomian", layanan: "DBHCHT" },
  { pd: "Biro PBI",        layanan: "Data Pemilihan PBI" },
  { pd: "Biro PBI",        layanan: "Progress PBI (tender, non tender, pencatatan, e-purchasing, swakelola)" },
  { pd: "Biro PBI",        layanan: "layanan monev kabupaten kota" },
  { pd: "Biro PBI",        layanan: "layanan monev PDN UME" },
  { pd: "Biro PBI",        layanan: "Data Perencanaan PBI" },
  { pd: "Biro PBI",        layanan: "layanan monev strategis" },
  { pd: "Biro PBI",        layanan: "layanan data transaksi toko online dari PD Jawa Barat" },
  { pd: "Biro PBI",        layanan: "Data nilai realisasi toko daring PD Jawa Barat" },
  { pd: "Biro PBI",        layanan: "Data market place yang digunakan" },
];

const DUMMY_LAYANAN_BELUM = [
  { pd: "Dispusipda",       layanan: "Pengajuan kunjungan secara rombongan" },
  { pd: "Dispusipda",       layanan: "Permohonan akun arsip" },
  { pd: "Dispusipda",       layanan: "Pencarian data buku (katalog buku/deposit)" },
  { pd: "DLH",              layanan: "Pengajuan rinciana teknis dan persetujuan teknis terkait lingkungan" },
  { pd: "DLH",              layanan: "Surat keterangan dan rekomendasi analisis dampak lalu lintas (Andalate)" },
  { pd: "Dishub",           layanan: "SIUPT(Surat Usaha Izin Pengusahaan Transportasi)" },
  { pd: "Bakesbangpol",     layanan: "- Fasilitasi surat keterangan terdaftar atau registrasi partai politik" },
  { pd: "Bakesbangpol",     layanan: "- surat keterangan keterangan ormas" },
  { pd: "Biro Umum",        layanan: "Rekomendasi magang simila" },
  { pd: "Biro Kesos",       layanan: "Layanan pemantauan kebijakan mengenai 3B urusan bidang kesejahteraan rakyat" },
  { pd: "Disperindag",      layanan: "Pengujian mutu barang keramik dan tabung gas" },
  { pd: "Disperindag",      layanan: "Perlindungan Konsumen" },
  { pd: "Disperindag",      layanan: "Penerbitan Surat Keterangan Asal (SKA)" },
  { pd: "Disperindag",      layanan: "Fasilitas mamin" },
  { pd: "Disperindag",      layanan: "Fasilitas halal" },
];

// Section 5: Layanan BLM Terdigitalisasi
const DUMMY_BLM_DIGITAL = [
  { bulan: "JAN", luarDC: 11, manual: 23 },
  { bulan: "FEB", luarDC: 10, manual: 23 },
  { bulan: "MAR", luarDC: 10, manual: 23 },
];

// Section 6: Kerentanan Aplikasi
const DUMMY_KERENTANAN_SUMMARY = [
  { bulan: "2025", jumlah: 81 },
  { bulan: "JAN",  jumlah: 33 },
  { bulan: "FEB",  jumlah: 22 },
  { bulan: "MAR",  jumlah: 11 },
];

const DUMMY_KERENTANAN_PD = [
  { pd: "Inspektorat",                    jan: 7, feb: 1, mar: 0 },
  { pd: "Dinas Kesehatan",                jan: 0, feb: 0, mar: 0 },
  { pd: "Dinas Bina Marga dan PR",        jan: 0, feb: 0, mar: 0 },
  { pd: "Dinas Komunikasi dan Informatika", jan: 5, feb: 3, mar: 2 },
  { pd: "Dinas Lingkungan Hidup",         jan: 2, feb: 0, mar: 0 },
  { pd: "Dinas Perindustrian dan Perdagangan", jan: 2, feb: 1, mar: 1 },
  { pd: "Dinas Energi dan SDA Mineral",   jan: 2, feb: 2, mar: 2 },
  { pd: "Dinas Kehutanan",                jan: 2, feb: 2, mar: 2 },
  { pd: "Dinas Perkebunan",               jan: 2, feb: 0, mar: 0 },
  { pd: "Badan Kepegawaian Daerah",       jan: 0, feb: 0, mar: 0 },
  { pd: "Badan Perencanaan Pembangunan",  jan: 1, feb: 1, mar: 0 },
];

// Section 7: Katalaps Kab/Kota
const DUMMY_KATALAPS = [
  { no: 1,  kabkota: "Kabupaten Bogor",       jan: 4,  feb: 6,  mar: 6  },
  { no: 2,  kabkota: "Kabupaten Sukabumi",     jan: 6,  feb: 6,  mar: 6  },
  { no: 3,  kabkota: "Kabupaten Indramayu",    jan: 4,  feb: 4,  mar: 4  },
  { no: 4,  kabkota: "Kabupaten Pangandaran",  jan: 49, feb: 49, mar: 49 },
  { no: 5,  kabkota: "Kabupaten Garut",        jan: 24, feb: 24, mar: 24 },
  { no: 6,  kabkota: "Kabupaten Ciamis",       jan: 33, feb: 34, mar: 34 },
  { no: 7,  kabkota: "Kota Cimahi",            jan: 4,  feb: 4,  mar: 4  },
  { no: 8,  kabkota: "Kota Sukabumi",          jan: 1,  feb: 1,  mar: 1  },
  { no: 9,  kabkota: "Kota Tasikmalaya",       jan: 35, feb: 35, mar: 35 },
  { no: 10, kabkota: "Kota Cirebon",           jan: 2,  feb: 2,  mar: 2  },
  { no: 11, kabkota: "Kota Tasikmalaya",       jan: 2,  feb: 2,  mar: 2  },
  { no: 12, kabkota: "Kabupaten Sukabumi",     jan: 5,  feb: 5,  mar: 5  },
  { no: 13, kabkota: "Kota Bekasi",            jan: 33, feb: 35, mar: 35 },
  { no: 14, kabkota: "Kabupaten Bandung Barat", jan: 1, feb: 1,  mar: 1  },
  { no: 15, kabkota: "Kabupaten Sumedang",     jan: 44, feb: 44, mar: 44 },
  { no: 16, kabkota: "Kabupaten Majalengka",   jan: 7,  feb: 7,  mar: 7  },
  { no: 17, kabkota: "Kota Bandung",           jan: 9,  feb: 9,  mar: 9  },
  { no: 18, kabkota: "Kota Cirebon",           jan: 6,  feb: 6,  mar: 6  },
  { no: 19, kabkota: "Kota Bogor",             jan: 2,  feb: 2,  mar: 2  },
  { no: 20, kabkota: "Kabupaten Karawang",     jan: 7,  feb: 7,  mar: 7  },
  { no: 21, kabkota: "Kabupaten Kuningan",     jan: 7,  feb: 7,  mar: 7  },
  { no: 22, kabkota: "Kabupaten Banjar",       jan: 0,  feb: 0,  mar: 0  },
  { no: 23, kabkota: "Kota Depok",             jan: 15, feb: 15, mar: 15 },
  { no: 24, kabkota: "Kabupaten Bekasi",       jan: 2,  feb: 2,  mar: 2  },
  { no: 25, kabkota: "Kabupaten Purwakarta",   jan: 15, feb: 15, mar: 16 },
  { no: 26, kabkota: "Kota Bandung",           jan: 14, feb: 14, mar: 14 },
];

// Section 8: Email & Drive Jabar
const DUMMY_EMAIL = [
  { bulan: "2025", userAsn: 50823, userLain: 1472, userAktif: 7573 },
  { bulan: "JAN",  userAsn: 50264, userLain: 1475, userAktif: 4232 },
  { bulan: "FEB",  userAsn: 50264, userLain: 1479, userAktif: 4242 },
  { bulan: "MAR",  userAsn: 50264, userLain: 1479, userAktif: 8577 },
];

const DUMMY_DRIVE = [
  { bulan: "2025", user: 5703 },
  { bulan: "JAN",  user: 5905 },
  { bulan: "FEB",  user: 6207 },
  { bulan: "MAR",  user: 6459 },
];

export default function DashboardPengelolaan() {
  const router = useRouter();
  const currentYear = new Date().getFullYear();
  const [expandedYears, setExpandedYears] = useState<Record<number, boolean>>({});
  const historyYears = [currentYear, currentYear - 1, currentYear - 2, currentYear - 3];
  const toggle = (y: number) => setExpandedYears((p) => ({ ...p, [y]: !p[y] }));

  const handleUnduh = async () => {
  try {
    const blob = await exportReport(TEAM_ROUTE, currentYear);
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `APTIKA_Tools_${TEAM_LABEL}_${currentYear}.csv`;
    a.click();
  } catch {
    alert("Gagal mengunduh. Pastikan BE aktif.");
  }
};

  const S = {
    page: { fontFamily: "'Plus Jakarta Sans', sans-serif", padding: "28px" } as React.CSSProperties,
    card: { backgroundColor: "white", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "20px 24px", marginBottom: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" } as React.CSSProperties,
    badge: (color = "#fbbf24") => ({ display: "block", backgroundColor: color, color: color === "#fbbf24" ? "#78350f" : "white", fontSize: "11px", fontWeight: "700", padding: "10px 14px", borderRadius: "6px", letterSpacing: "0.5px", marginBottom: "14px", textAlign: "center" as const }) as React.CSSProperties,
    chartTitle: { fontSize: "12px", fontWeight: "700", color: "#0f172a", textAlign: "center" as const, textTransform: "uppercase" as const, lineHeight: 1.6, marginBottom: "14px" } as React.CSSProperties,
    table: { width: "100%", borderCollapse: "collapse" as const, fontSize: "11px" } as React.CSSProperties,
    th: { backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "6px 8px", fontWeight: "700", color: "#475569", textAlign: "center" as const, fontSize: "10px" } as React.CSSProperties,
    thL: { backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "6px 8px", fontWeight: "700", color: "#475569", textAlign: "left" as const, fontSize: "10px" } as React.CSSProperties,
    thG: (color: string) => ({ backgroundColor: color, border: "1px solid #e2e8f0", padding: "6px 8px", fontWeight: "700", color: "white", textAlign: "center" as const, fontSize: "10px", letterSpacing: "0.3px" }) as React.CSSProperties,
    td: { border: "1px solid #e2e8f0", padding: "6px 8px", textAlign: "center" as const, color: "#334155", fontSize: "11px" } as React.CSSProperties,
    tdL: { border: "1px solid #e2e8f0", padding: "6px 8px", color: "#334155", fontSize: "11px" } as React.CSSProperties,
    grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" } as React.CSSProperties,
  };

  const xAxis = { tick: { fontSize: 10, fill: "#64748b" }, axisLine: false as const, tickLine: false as const };
  const yAxis = { tick: { fontSize: 10, fill: "#64748b" }, axisLine: false as const, tickLine: false as const };
  const tip = { fontSize: 11, borderRadius: 8, border: "1px solid #e2e8f0" };

  const emptyMonths = MONTHS.slice(3);

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');`}</style>
      <div style={S.page}>

        {/* HEADER */}
        <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.4px" }}>{TEAM_LABEL}</div>
        <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px", marginBottom: "24px" }}>APTIKA Tools · Dashboard Rekap Data · {currentYear}</div>

        {/* ── SECTION 1: DATA BULAN LALU ── */}
        <div style={S.card}>
          <div style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", marginBottom: "14px" }}>Data Bulan Lalu</div>
          <div style={S.chartTitle}>REKAPITULASI PENDATAAN APLIKASI PEMPROV JABAR<br />TAHUN {currentYear}</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={DUMMY_PENDATAAN} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="bulan" {...xAxis} />
              <YAxis {...yAxis} />
              <Tooltip contentStyle={tip} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="jumlah" name="JUMLAH APLIKASI" fill="#1d4ed8" radius={[3,3,0,0]} />
              <Bar dataKey="profil" name="PROFIL" fill="#f97316" radius={[3,3,0,0]} />
              <Bar dataKey="repository" name="REPOSITORY" fill="#94a3b8" radius={[3,3,0,0]} />
              <Bar dataKey="pse" name="TERDAFTAR PSE" fill="#f59e0b" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ ...S.badge(), marginTop: "16px" }}>PENDATAAN APLIKASI {currentYear} (BERDASARKAN KATALAPS)</div>
          <div style={{ overflowX: "auto" }}>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.thL}></th>
                  {DUMMY_PENDATAAN.map((d, i) => <th key={i} style={S.th}>{d.bulan}</th>)}
                  {emptyMonths.map((m) => <th key={m} style={S.th}>{m}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "JUMLAH APLIKASI", key: "jumlah" },
                  { label: "PROFIL", key: "profil" },
                  { label: "REPOSITORY", key: "repository" },
                  { label: "TERDAFTAR PSE", key: "pse" },
                ].map((row) => (
                  <tr key={row.key}>
                    <td style={{ ...S.tdL, fontWeight: "600" }}>{row.label}</td>
                    {DUMMY_PENDATAAN.map((d, i) => <td key={i} style={S.td}>{(d as any)[row.key]}</td>)}
                    {emptyMonths.map((m) => <td key={m} style={S.td}></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── SECTION 2: TOT PENGEMBANGAN APLIKASI ── */}
        <div style={S.card}>
          <div style={{ ...S.badge("#16a34a") }}>TOT PENGEMBANGAN APLIKASI</div>
          <div style={{ overflowX: "auto", marginBottom: "20px" }}>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.thG("#16a34a")}>Bulan</th>
                  <th style={S.thG("#16a34a")}>Perangkat Daerah</th>
                  <th style={S.thG("#16a34a")}>Nama Aplikasi dan uraian</th>
                </tr>
              </thead>
              <tbody>
                {DUMMY_TOT_DETAIL.map((row, i) => (
                  <tr key={i}>
                    <td style={S.td}>{row.bulan}</td>
                    <td style={S.tdL}>{row.pd}</td>
                    <td style={S.tdL}>{row.aplikasi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={S.grid2}>
            <div>
              <div style={S.chartTitle}>TOT PENGEMBANGAN APLIKASI<br />TAHUN {currentYear}</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={DUMMY_TOT_CHART} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="bulan" {...xAxis} />
                  <YAxis {...yAxis} />
                  <Tooltip contentStyle={tip} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="jumlahPD" name="JUMLAH PD" fill="#1d4ed8" radius={[3,3,0,0]} />
                  <Bar dataKey="jumlahAplikasi" name="JUMLAH APLIKASI" fill="#f97316" radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div>
              <div style={S.chartTitle}>JUMLAH APLIKASI HASIL PENGEMBANGAN TOT<br />TAHUN {currentYear}</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={DUMMY_TOT_CHART} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="bulan" {...xAxis} />
                  <YAxis {...yAxis} />
                  <Tooltip contentStyle={tip} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="jumlahAplikasi" name="JUMLAH APLIKASI" fill="#1d4ed8" radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ ...S.badge("#16a34a"), marginTop: "16px" }}>FASILITASI DUKUNGAN TIM PADA PENGEMBANGAN APLIKASI PERANGKAT DAERAH (TOT)</div>
          <div style={{ overflowX: "auto" }}>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.thL}></th>
                  {["JAN","FEB","MAR"].map((m) => <th key={m} style={S.th}>{m}</th>)}
                  {MONTHS.slice(3).map((m) => <th key={m} style={S.th}>{m}</th>)}
                </tr>
              </thead>
              <tbody>
                {DUMMY_FASILITASI.map((row, i) => (
                  <tr key={i}>
                    <td style={{ ...S.tdL, fontWeight: "600" }}>{row.label}</td>
                    <td style={S.td}>{row.jan}</td>
                    <td style={S.td}>{row.feb}</td>
                    <td style={S.td}>{row.mar}</td>
                    {MONTHS.slice(3).map((m) => <td key={m} style={S.td}></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── SECTION 3: PEMETAAN INTEGRASI APLIKASI ── */}
        <div style={S.card}>
          <div style={S.chartTitle}>PEMETAAN INTEGRASI APLIKASI</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={DUMMY_INTEGRASI} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="bulan" {...xAxis} />
              <YAxis {...yAxis} />
              <Tooltip contentStyle={tip} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="jumlah" name="JUMLAH APLIKASI" fill="#1d4ed8" radius={[3,3,0,0]} />
              <Bar dataKey="peluang" name="PELUANG INTEGRASI" fill="#f97316" radius={[3,3,0,0]} />
              <Bar dataKey="sudah" name="SUDAH INTEGRASI" fill="#94a3b8" radius={[3,3,0,0]} />
              <Bar dataKey="belum" name="BELUM INTEGRASI" fill="#f59e0b" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ overflowX: "auto", marginTop: "16px" }}>
            <div style={S.badge()}>PEMETAAN INTEGRASI APLIKASI</div>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.thL}></th>
                  {DUMMY_INTEGRASI.map((d, i) => <th key={i} style={S.th}>{d.bulan}</th>)}
                  {MONTHS.slice(3).map((m) => <th key={m} style={S.th}>{m}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "JUMLAH APLIKASI", key: "jumlah" },
                  { label: "PELUANG INTEGRASI", key: "peluang" },
                  { label: "SUDAH INTEGRASI", key: "sudah" },
                  { label: "BELUM INTEGRASI", key: "belum" },
                ].map((row) => (
                  <tr key={row.key}>
                    <td style={{ ...S.tdL, fontWeight: "600" }}>{row.label}</td>
                    {DUMMY_INTEGRASI.map((d, i) => <td key={i} style={S.td}>{(d as any)[row.key]}</td>)}
                    {MONTHS.slice(3).map((m) => <td key={m} style={S.td}></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── SECTION 4: LAYANAN DI LUAR PEMPROV & BELUM TERDIGITALISASI ── */}
        <div style={S.card}>
          <div style={S.grid2}>
            <div>
              <div style={S.badge("#16a34a")}>LAYANAN DI LUAR PEMPROV</div>
              <table style={S.table}>
                <thead>
                  <tr>
                    <th style={S.thG("#16a34a")}>PD PENGAMPU</th>
                    <th style={S.thG("#16a34a")}>NAMA LAYANAN/APLIKASI</th>
                  </tr>
                </thead>
                <tbody>
                  {DUMMY_LAYANAN_LUAR.map((row, i) => (
                    <tr key={i}>
                      <td style={S.tdL}>{row.pd}</td>
                      <td style={S.tdL}>{row.layanan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <div style={S.badge("#f59e0b")}>LAYANAN BELUM TERDIGITALISASI</div>
              <table style={S.table}>
                <thead>
                  <tr>
                    <th style={S.thG("#f59e0b")}>PD PENGAMPU</th>
                    <th style={S.thG("#f59e0b")}>NAMA LAYANAN/APLIKASI</th>
                  </tr>
                </thead>
                <tbody>
                  {DUMMY_LAYANAN_BELUM.map((row, i) => (
                    <tr key={i}>
                      <td style={S.tdL}>{row.pd}</td>
                      <td style={S.tdL}>{row.layanan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── SECTION 5: LAYANAN BLM TERDIGITALISASI ── */}
        <div style={S.card}>
          <div style={S.chartTitle}>JUMLAH LAYANNAN BLM TERDIGITALISASI<br />TAHUN {currentYear}</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={DUMMY_BLM_DIGITAL} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="bulan" {...xAxis} />
              <YAxis {...yAxis} />
              <Tooltip contentStyle={tip} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="luarDC" name="LUAR DC JABAR" fill="#1d4ed8" radius={[3,3,0,0]} />
              <Bar dataKey="manual" name="LAYANAN MANUAL" fill="#f97316" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ overflowX: "auto", marginTop: "16px" }}>
            <div style={S.badge()}>APLIKASI/LAYANAN YANG MENJADI TARGET PENGEMBANGAN</div>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.thL}></th>
                  {DUMMY_BLM_DIGITAL.map((d, i) => <th key={i} style={S.th}>{d.bulan}</th>)}
                  {MONTHS.slice(3).map((m) => <th key={m} style={S.th}>{m}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "LUAR DC JABAR", key: "luarDC" },
                  { label: "LAYANAN MANUAL", key: "manual" },
                ].map((row) => (
                  <tr key={row.key}>
                    <td style={{ ...S.tdL, fontWeight: "600" }}>{row.label}</td>
                    {DUMMY_BLM_DIGITAL.map((d, i) => <td key={i} style={S.td}>{(d as any)[row.key]}</td>)}
                    {MONTHS.slice(3).map((m) => <td key={m} style={S.td}></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── SECTION 6: KERENTANAN APLIKASI ── */}
        <div style={S.card}>
          <div style={S.chartTitle}>REKAP KERENTANAN PADA APLIKASI PEMPROV JABAR<br />TAHUN {currentYear}</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={DUMMY_KERENTANAN_SUMMARY} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="bulan" {...xAxis} />
              <YAxis {...yAxis} />
              <Tooltip contentStyle={tip} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="jumlah" name="JUMLAH APLIKASI" fill="#1d4ed8" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>

          <div style={{ marginTop: "20px" }}>
            <div style={S.badge()}>REKAP KERENTANAN APLIKASI PER PERANGKAT DAERAH</div>
            <div style={{ overflowX: "auto" }}>
              <table style={S.table}>
                <thead>
                  <tr>
                    <th style={S.thL}>PERANGKAT DAERAH</th>
                    {["JAN","FEB","MAR"].map((m) => <th key={m} style={S.th}>{m}</th>)}
                    {MONTHS.slice(3).map((m) => <th key={m} style={S.th}>{m}</th>)}
                    <th style={S.th}>Jumlah</th>
                  </tr>
                </thead>
                <tbody>
                  {DUMMY_KERENTANAN_PD.map((row, i) => (
                    <tr key={i}>
                      <td style={S.tdL}>{row.pd}</td>
                      <td style={S.td}>{row.jan || ""}</td>
                      <td style={S.td}>{row.feb || ""}</td>
                      <td style={S.td}>{row.mar || ""}</td>
                      {MONTHS.slice(3).map((m) => <td key={m} style={S.td}></td>)}
                      <td style={{ ...S.td, fontWeight: "600" }}>{row.jan + row.feb + row.mar}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ overflowX: "auto", marginTop: "16px" }}>
            <div style={S.badge()}>KERENTANAN PADA APLIKASI PEMPROV JABAR</div>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.thL}></th>
                  {DUMMY_KERENTANAN_SUMMARY.map((d, i) => <th key={i} style={S.th}>{d.bulan}</th>)}
                  {MONTHS.slice(3).map((m) => <th key={m} style={S.th}>{m}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...S.tdL, fontWeight: "600" }}>JUMLAH APLIKASI</td>
                  {DUMMY_KERENTANAN_SUMMARY.map((d, i) => <td key={i} style={S.td}>{d.jumlah}</td>)}
                  {MONTHS.slice(3).map((m) => <td key={m} style={S.td}></td>)}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ── SECTION 7: KATALAPS KAB/KOTA ── */}
        <div style={S.card}>
          <div style={S.chartTitle}>REKAPITULASI PENDATAAN<br />APLIKASI KABUPATEN/KOTA MELALUI KATALAPS<br />TAHUN {currentYear}</div>
          <div style={{ overflowX: "auto" }}>
            <div style={S.badge()}>KATALAPS KABUPATEN KOTA</div>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.th}>No</th>
                  <th style={S.thL}>KABUPATEN/KOTA</th>
                  {["JAN","FEB","MAR"].map((m) => <th key={m} style={S.th}>{m}</th>)}
                  {MONTHS.slice(3).map((m) => <th key={m} style={S.th}>{m}</th>)}
                </tr>
              </thead>
              <tbody>
                {DUMMY_KATALAPS.map((row) => (
                  <tr key={row.no}>
                    <td style={S.td}>{row.no}</td>
                    <td style={S.tdL}>{row.kabkota}</td>
                    <td style={S.td}>{row.jan}</td>
                    <td style={S.td}>{row.feb}</td>
                    <td style={S.td}>{row.mar}</td>
                    {MONTHS.slice(3).map((m) => <td key={m} style={S.td}></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── SECTION 8: EMAIL & DRIVE JABAR ── */}
        <div style={S.card}>
          <div style={S.chartTitle}>LAYANAN PENGELOLAAN EMAIL jabarprov.go.id<br />TAHUN {currentYear}</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={DUMMY_EMAIL} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="bulan" {...xAxis} />
              <YAxis {...yAxis} tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
              <Tooltip contentStyle={tip} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="userAsn" name="JUMLAH USER (ASN)" fill="#1d4ed8" radius={[3,3,0,0]} />
              <Bar dataKey="userLain" name="MLAH USER (LAINNYA)" fill="#f97316" radius={[3,3,0,0]} />
              <Bar dataKey="userAktif" name="JUMLAH USER AKTIF" fill="#94a3b8" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ overflowX: "auto", marginTop: "12px" }}>
            <div style={S.badge()}>LAYANAN PENGELOLAAN EMAIL</div>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.thL}></th>
                  {DUMMY_EMAIL.map((d, i) => <th key={i} style={S.th}>{d.bulan}</th>)}
                  {MONTHS.slice(3).map((m) => <th key={m} style={S.th}>{m}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "JUMLAH USER ASN", key: "userAsn" },
                  { label: "MLAH USER (LAINNYA)", key: "userLain" },
                  { label: "JUMLAH USER AKTIF", key: "userAktif" },
                ].map((row) => (
                  <tr key={row.key}>
                    <td style={{ ...S.tdL, fontWeight: "600" }}>{row.label}</td>
                    {DUMMY_EMAIL.map((d, i) => <td key={i} style={S.td}>{(d as any)[row.key].toLocaleString()}</td>)}
                    {MONTHS.slice(3).map((m) => <td key={m} style={S.td}></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: "24px" }}>
            <div style={S.chartTitle}>LAYANAN DRIVE JABAR<br />TAHUN {currentYear}</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={DUMMY_DRIVE} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="bulan" {...xAxis} />
                <YAxis {...yAxis} />
                <Tooltip contentStyle={tip} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="user" name="JUMLAH USER" fill="#16a34a" radius={[3,3,0,0]} />
              </BarChart>
            </ResponsiveContainer>
            <div style={{ overflowX: "auto", marginTop: "12px" }}>
              <div style={S.badge()}>LAYANAN DRIVE JABAR</div>
              <table style={S.table}>
                <thead>
                  <tr>
                    <th style={S.thL}></th>
                    {DUMMY_DRIVE.map((d, i) => <th key={i} style={S.th}>{d.bulan}</th>)}
                    {MONTHS.slice(3).map((m) => <th key={m} style={S.th}>{m}</th>)}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ ...S.tdL, fontWeight: "600" }}>JUMLAH USER</td>
                    {DUMMY_DRIVE.map((d, i) => <td key={i} style={S.td}>{d.user.toLocaleString()}</td>)}
                    {MONTHS.slice(3).map((m) => <td key={m} style={S.td}></td>)}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Form Data Bulan Ini */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "16px" }}>
            <span style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>Form Data Bulan Ini</span>
            <button onClick={handleUnduh} style={{ background: "#f1f5f9", color: "#475569", border: "1px solid #e2e8f0", padding: "4px 14px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Unduh Data</button>
            <button onClick={() => router.push("/pengelolaanaplikasi/edit")} style={{ background: "#fef3c7", color: "#92400e", fontSize: "11px", fontWeight: "700", padding: "4px 14px", borderRadius: "6px", border: "1px solid #fcd34d", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Edit</button>
          </div>
        </div>

        {/* ── TOMBOL AKSI ── */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
          <button onClick={handleUnduh} style={{ background: "#f1f5f9", color: "#475569", border: "1px solid #e2e8f0", padding: "9px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>↓ Unduh Data</button>
          <button onClick={() => router.push("/pengelolaanaplikasi/edit")} style={{ background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d", padding: "9px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>✎ Edit</button>
          <button onClick={() => router.push("/pengelolaanaplikasi/input")} style={{ background: "linear-gradient(135deg, #0f2540, #1d4ed8)", color: "white", border: "none", padding: "9px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>+ Isi Form Rekapitulasi</button>
        </div>

        {/* ── RIWAYAT DATA ── */}
        <div style={S.card}>
          <div style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", marginBottom: "16px" }}>Riwayat Data {TEAM_LABEL}</div>
          {historyYears.map((year) => (
            <div key={year} style={{ marginBottom: "10px" }}>
              <button onClick={() => toggle(year)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: expandedYears[year] ? "#eff6ff" : "#f8fafc", border: "1px solid", borderColor: expandedYears[year] ? "#bfdbfe" : "#e2e8f0", borderRadius: expandedYears[year] ? "10px 10px 0 0" : "10px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: "600", color: expandedYears[year] ? "#1d4ed8" : "#334155" }}>
                <span>{year}</span>
                <span style={{ fontSize: "11px", color: "#94a3b8" }}>{expandedYears[year] ? "▲ Tutup" : "▼ Pilih bulan"}</span>
              </button>
              {expandedYears[year] && (
                <div style={{ border: "1px solid #bfdbfe", borderTop: "none", borderRadius: "0 0 10px 10px", overflow: "hidden" }}>
                  {MONTHS.map((m, i) => (
                    <div key={m} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 14px", borderBottom: i < 11 ? "1px solid #f1f5f9" : "none", background: "white" }}>
                      <span style={{ fontSize: "12px", color: "#475569", fontWeight: "500" }}>{m} {year}</span>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button onClick={() => router.push(`/pengelolaanaplikasi/history/${year}/${i + 1}`)} style={{ background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe", padding: "4px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Lihat</button>
                        <button onClick={() => router.push(`/pengelolaanaplikasi/edit?year=${year}&month=${i + 1}`)} style={{ background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d", padding: "4px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Edit</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </>
  );
}