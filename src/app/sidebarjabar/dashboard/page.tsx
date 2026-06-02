"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend,
} from "recharts";
import { getReports, exportReport } from "@/services/api";

const MONTHS = ["JAN","FEB","MAR","APR","MEI","JUN","JUL","AGS","SEP","OKT","NOV","DES"];
const MONTHS_FULL = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

// ─── Dummy Data ────────────────────────────────────────────────────────────

const DUMMY_PENGGUNA = [
  { month: "2025", jmlUser: 52402, jmlAktif: 33972, jmlDok: 127413 },
  { month: "Jan",  jmlUser: 52405, jmlAktif: 12763, jmlDok: 73186  },
  { month: "Feb",  jmlUser: 52399, jmlAktif: 38615, jmlDok: 135564 },
  { month: "Mar",  jmlUser: 73231, jmlAktif: 34947, jmlDok: 98141  },
];

const DUMMY_PD_RENDAH = [
  { pd: "SEKRETARIAT DPRD",                        jml: 76  },
  { pd: "BADAN PENGHUBUNG",                        jml: 239 },
  { pd: "DINAS PEMUDA DAN OLAHRAGA",               jml: 239 },
  { pd: "DINAS KEPENDUDUKAN DAN PENCATATAN SIPIL", jml: 267 },
  { pd: "BADAN PENGEMBANGAN SDM",                  jml: 286 },
];

const DUMMY_PD_TINGGI = [
  { pd: "DINAS PENDIDIKAN",                           jml: 54068 },
  { pd: "DINAS KESEHATAN",                            jml: 8331  },
  { pd: "BPKAD",                                      jml: 3307  },
  { pd: "SEKRETARIAT DAERAH",                         jml: 3147  },
  { pd: "DINAS TENAGA KERJA DAN TRANSMIGRASI",        jml: 2286  },
];

const DUMMY_PD_LIST: (string | number)[][] = [
  ["Badan Penghubung",78,174,257,239],
  ["Sekretariat DPRD",72,192,195,76],
  ["Dinas Kependudukan dan Pencatatan Sipil",178,242,367,267],
  ["Dinas Pemuda dan Olahraga",360,270,450,239],
  ["Dinas Pemberdayaan Masyarakat dan Desa",108,315,614,1794],
  ["Badan Penanggulangan Bencana Daerah",331,364,483,459],
  ["Inspektorat Daerah",348,372,689,366],
  ["Badan Pengembangan Sumber Daya Manusia",404,372,393,286],
  ["Satuan Polisi Pamong Praja",368,388,495,395],
  ["Dinas Penanaman Modal dan PTSP",202,499,597,352],
  ["Badan Kesatuan Bangsa dan Politik",623,505,485,444],
  ["Badan Penelitian dan Pengembangan Daerah",432,522,381,371],
  ["Badan Perencanaan Pembangunan Daerah",297,531,616,457],
  ["Dinas Komunikasi dan Informatika",713,567,1095,894],
  ["Dinas Pariwisata dan Kebudayaan",889,574,667,410],
  ["Dinas Sosial",500,614,1441,899],
  ["Badan Kepegawaian Daerah",543,648,1213,1214],
  ["Dinas Kehutanan",239,670,159,805],
  ["Dinas Perindustrian dan Perdagangan",705,854,2433,1125],
  ["Dinas Perpustakaan dan Kearsipan Daerah",791,877,810,500],
  ["Dinas Kelautan dan Perikanan",495,903,1662,1262],
  ["Dinas Pemberdayaan Perempuan, PA dan KB",619,1029,544,543],
  ["Dinas Perkebunan",500,1197,1067,794],
  ["Dinas Koperasi dan Usaha Kecil",531,1422,774,464],
  ["Dinas Ketahanan Pangan dan Peternakan",500,1592,1981,1205],
  ["Dinas Perhubungan",726,1624,1144,1556],
  ["Dinas Sumber Daya Air",868,1635,1403,1239],
  ["Dinas Bina Marga dan Penataan Ruang",500,1766,1682,1112],
  ["Dinas Tanaman Pangan dan Hortikultura",724,1792,2619,1931],
  ["Dinas Lingkungan Hidup",807,2058,2619,1592],
  ["Dinas Perumahan dan Permukiman",1324,2735,873,619],
  ["Badan Pengelolaan Keuangan dan Aset Daerah",785,2968,2791,3307],
  ["Dinas Tenaga Kerja dan Transmigrasi",1279,3112,2825,2286],
  ["Dinas Energi dan Sumber Daya Mineral",1255,3141,2269,1518],
  ["Badan Pendapatan Daerah",1162,3290,2827,1570],
  ["Sekretariat Daerah",3186,3770,3824,3147],
  ["Dinas Kesehatan",4164,8415,10480,8331],
  ["Dinas Pendidikan",7355,22197,79841,54068],
];

const DUMMY_JENIS_DOK: (string | number)[][] = [
  ["BERITA ACARA",402,566,436,11],
  ["BERITA ACARA GUBERNUR",0,0,0,0],
  ["BERITA DAERAH",0,1,0,0],
  ["DAFTAR HADIR",16,38,22,0],
  ["DAFTAR PENGELUARAN RIIL (DPR)",72,12,21,0],
  ["KENAIKAN GAJI BERKALA (KGB)",593,7481,4447,14],
  ["KEPUTUSAN GUBERNUR",51,293,94,3],
  ["KEPUTUSAN GUBERNUR TTE SETDA",2,10,8,0],
  ["LAMPIRAN CHECKLIST VERIFIKASI KELENGKAPAN DOKUMEN SPP",591,1003,487,27],
  ["LAMPIRAN SURAT",200,335,445,1],
  ["LAPORAN",1430,3696,2374,76],
  ["LAPORAN GUBERNUR",3,3,3,0],
  ["LAPORAN HASIL PENGUJIAN LABORATORIUM BENIH",0,0,0,0],
  ["LAPORAN KEUANGAN BUKU KAS UMUM",69,237,405,4],
  ["LAPORAN KEUANGAN BUKU PEMBANTU PAJAK",15,31,33,1],
  ["LAPORAN KEUANGAN BUKU PEMBANTU SUB RINCIAN OBJEK BELANJA",15,54,67,1],
  ["LAPORAN KEUANGAN DAFTAR TRANSAKSI HARIAN BELANJA DAERAH",13,37,27,0],
  ["LAPORAN KEUANGAN SPJ",490,626,444,10],
  ["LAPORAN KEUANGAN SPTJB",102,101,74,0],
  ["LAPORAN LANDSCAPE A4",2,1,2,0],
  ["LAPORAN LANDSCAPE F4",11,15,8,0],
  ["LEMBARAN DAERAH",0,2,1,0],
  ["MEMO",0,13,0,0],
  ["NOTA DINAS",3542,5363,4448,31],
  ["NOTA DINAS GUBERNUR",3,7,7,0],
  ["NOTA PENCAIRAN DANA (NPD)",645,309,682,1],
  ["NOTULEN",94,85,103,2],
  ["PENGUMUMAN",4,25,23,0],
  ["PERATURAN DAERAH",1,1,3,0],
  ["PERATURAN GUBERNUR",0,2,8,0],
  ["PERSETUJUAN GUBERNUR DENGAN DPRD",0,13,0,0],
  ["PIAGAM",58,0,10,0],
  ["PROPOSAL",40,13,57,1],
  ["RADIOGRAM",1,64,2,0],
  ["REKAP GAJI",81,194,113,5],
  ["REKAP TUNJANGAN TAMBAHAN PENGHASILAN",115,66,138,10],
  ["REKOMENDASI GUBERNUR",3,12,2,0],
  ["RENCANA RINCIAN PENGUNAAN",77,146,103,0],
  ["SASARAN KINERJA PEGAWAI (SKP)",752,16996,82674,39],
  ["SERTIFIKAT",288,1,1242,0],
  ["SERTIFIKAT BENIH UNGGUL",47,184,187,0],
  ["SURAT BIASA",8729,18595,14711,56],
  ["SURAT BIASA GUBERNUR / WAKIL GUBERNUR",0,0,0,0],
  ["SURAT BIASA GUBERNUR ATAU WAKIL GUBERNUR",13,70,33,0],
  ["SURAT BIASA SEKRETARIS DAERAH A.N. GUBERNUR",21,60,18,0],
  ["SURAT EDARAN",27,42,86,0],
  ["SURAT EDARAN GUBERNUR",3,10,5,0],
  ["SURAT EDARAN SEKRETARIS DAERAH A.N. GUBERNUR",0,3,3,0],
  ["SURAT INSTRUKSI",27,18,44,0],
  ["SURAT IZIN",1299,1635,859,5],
  ["SURAT IZIN GUBERNUR",41,120,74,0],
  ["SURAT IZIN SEKRETARIS DAERAH A.N. GUBERNUR",0,0,0,0],
  ["SURAT KEPUTUSAN",0,0,0,0],
  ["SURAT KETERANGAN",1511,3435,2815,15],
  ["SURAT KETERANGAN GUBERNUR",1,2,1,0],
  ["SURAT KETERANGAN PEMBERHENTIAN PEMBAYARAN (SKPP)",112,521,359,2],
  ["SURAT KETERANGAN PENETAPAN ANGKA KREDIT (SK PAK)",20,426,930,2],
  ["SURAT KETERANGAN SEKRETARIS DAERAH A.N. GUBERNUR",0,1,1,0],
  ["SURAT PANGGILAN",74,142,109,0],
  ["SURAT PANGGILAN SEKRETARIS DAERAH A.N. GUBERNUR",1,0,0,0],
  ["SURAT PENGANTAR",614,1285,1053,2],
  ["SURAT PERINTAH GUBERNUR",10,32,26,0],
  ["SURAT PERINTAH MEMBAYAR (SPM)",1666,926,1171,27],
  ["SURAT PERINTAH PENCAIRAN DANA (SP2D)",22,1834,948,0],
  ["SURAT PERINTAH PERANGKAT DAERAH",3948,4448,4771,36],
  ["SURAT PERJALANAN DINAS",1179,1093,1486,0],
  ["SURAT PERMINTAAN PEMBAYARAN (SPP)",1581,1003,1205,26],
  ["SURAT PERNYATAAN",299,1117,1271,8],
  ["SURAT PERNYATAAN MELAKSANAKAN TUGAS",133,2672,547,4],
  ["SURAT PERNYATAAN MELAKSANAKAN TUGAS GUBERNUR",1,19,2,0],
  ["SURAT PERNYATAAN TANGGUNG JAWAB MUTLAK (SPTJM)",2164,1291,1350,53],
  ["SURAT PERNYATAAN VERIFIKASI PPK SKPD",92,620,57,26],
  ["SURAT PERNYATAAN VERIFIKASI PPK-SKPD",1067,13,750,0],
  ["SURAT REKOMENDASI",375,705,1050,0],
  ["SURAT TANDA REGISTRASI TENAGA TEKNIS KEFARMASIAN (STRTTK)",0,0,0,0],
  ["SURAT TANDA TAMAT PENDIDIKAN DAN PELATIHAN (STTPP)",0,0,0,0],
  ["SURAT UNDANGAN",634,939,625,1],
  ["SURAT UNDANGAN GUBERNUR",3,0,0,0],
  ["SURAT UNDANGAN GUBERNUR (PLAT MERAH)",0,0,0,0],
  ["SURAT UNDANGAN SEKRETARIS DAERAH A.N. GUBERNUR",2,2,5,0],
  ["TELAAHAN STAF",19,76,43,0],
  ["VISUM SURAT PERJALANAN DINAS",0,19,11,0],
];

const CHART_COLORS = { primary: "#1d4ed8", orange: "#f97316" };

// ─── Component ─────────────────────────────────────────────────────────────

export default function DashboardSidebar() {
  const router = useRouter();
  const team       = "SIDEBAR Jabar";
  const teamLabel  = "SIDEBAR Jabar";
  const teamBEName = "SIDEBAR Jabar";

  const currentYear  = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  const [pengguna,  setPengguna]  = useState<any[]>(DUMMY_PENGGUNA);
  const [pdRendah,  setPdRendah]  = useState<any[]>(DUMMY_PD_RENDAH);
  const [pdTinggi,  setPdTinggi]  = useState<any[]>(DUMMY_PD_TINGGI);
  const [pdList,    setPdList]    = useState<(string|number)[][]>(DUMMY_PD_LIST);
  const [jenisDok,  setJenisDok]  = useState<(string|number)[][]>(DUMMY_JENIS_DOK);
  const [loading,   setLoading]   = useState(true);
  const [isDummy,   setIsDummy]   = useState(false);
  const [expandedYears, setExpandedYears] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getReports(teamBEName);
        setPengguna(data?.pengguna   || DUMMY_PENGGUNA);
        setPdRendah(data?.pdRendah   || DUMMY_PD_RENDAH);
        setPdTinggi(data?.pdTinggi   || DUMMY_PD_TINGGI);
        setPdList(  data?.pdList     || DUMMY_PD_LIST);
        setJenisDok(data?.jenisDok   || DUMMY_JENIS_DOK);
        setIsDummy(false);
      } catch {
        setPengguna(DUMMY_PENGGUNA);
        setPdRendah(DUMMY_PD_RENDAH);
        setPdTinggi(DUMMY_PD_TINGGI);
        setPdList(DUMMY_PD_LIST);
        setJenisDok(DUMMY_JENIS_DOK);
        setIsDummy(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const historyYears = [currentYear, currentYear-1, currentYear-2, currentYear-3];
  const toggleYear   = (y: number) => setExpandedYears(p => ({ ...p, [y]: !p[y] }));

  const handleUnduh = async () => {
    try {
      const blob = await exportReport(team, currentYear);
      const url  = window.URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href     = url;
      a.download = `APTIKA_Tools_${teamLabel}_${currentYear}.csv`;
      a.click();
    } catch {
      alert("Gagal mengunduh. Pastikan BE aktif.");
    }
  };

  // filled months label (from pengguna data, skip index 0 = yearly summary)
  const filledCols = pengguna.slice(1).map(d => d.month ?? d.bulan ?? "");
  const emptyMonths = MONTHS.slice(filledCols.length);

  // ── Styles ──────────────────────────────────────────────────────────────
  const S = {
    page:       { fontFamily: "'Plus Jakarta Sans', sans-serif", padding: "28px", maxWidth: "1200px" } as React.CSSProperties,
    card:       { backgroundColor: "white", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "20px 24px", marginBottom: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" } as React.CSSProperties,
    badge:      { display: "block", backgroundColor: "#fbbf24", color: "#78350f", fontSize: "11px", fontWeight: "700", padding: "10px 14px", borderRadius: "6px", letterSpacing: "0.5px", marginBottom: "14px", textAlign: "center" as const } as React.CSSProperties,
    secTitle:   { fontSize: "12px", fontWeight: "700", color: "#0f172a", textAlign: "center" as const, textTransform: "uppercase" as const, lineHeight: 1.6, marginBottom: "14px" } as React.CSSProperties,
    tbl:        { width: "100%", borderCollapse: "collapse" as const, fontSize: "10px" } as React.CSSProperties,
    th:         { backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "5px 7px", fontWeight: "700", color: "#475569", textAlign: "center" as const, fontSize: "9px" } as React.CSSProperties,
    thL:        { backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "5px 7px", fontWeight: "700", color: "#475569", textAlign: "left"   as const, fontSize: "9px" } as React.CSSProperties,
    thY:        { backgroundColor: "#fbbf24", border: "1px solid #e2e8f0", padding: "5px 7px", fontWeight: "700", color: "#78350f", textAlign: "center" as const, fontSize: "9px" } as React.CSSProperties,
    thYL:       { backgroundColor: "#fbbf24", border: "1px solid #e2e8f0", padding: "5px 7px", fontWeight: "700", color: "#78350f", textAlign: "left"   as const, fontSize: "9px" } as React.CSSProperties,
    td:         { border: "1px solid #e2e8f0", padding: "4px 7px", textAlign: "center" as const, color: "#334155", fontSize: "10px" } as React.CSSProperties,
    tdL:        { border: "1px solid #e2e8f0", padding: "4px 7px", color: "#334155", fontSize: "10px" } as React.CSSProperties,
    g2:         { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" } as React.CSSProperties,
  };

  const tooltipStyle = { fontSize: 11, borderRadius: 8, border: "1px solid #e2e8f0" };
  const xAxisProps   = { tick: { fontSize: 9, fill: "#64748b" }, axisLine: false, tickLine: false };
  const yAxisProps   = { tick: { fontSize: 9, fill: "#64748b" }, axisLine: false, tickLine: false };

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');`}</style>

      <div style={S.page}>

        {/* ── HEADER ──────────────────────────────────────────────────── */}
        <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.4px" }}>{teamLabel}</div>
        <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px", marginBottom: "24px" }}>APTIKA Tools · Dashboard Rekap Data · {currentYear}</div>

        {/* ── CARD 1: CHART PENGGUNA + DOKUMEN ────────────────────────── */}
        <div style={S.card}>
          <div style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", marginBottom: "14px" }}>Data Bulan Lalu</div>

          {loading ? (
            <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", fontSize: "13px" }}>Memuat data...</div>
          ) : (
            <>
              <div style={S.secTitle}>JUMLAH PENGGUNA SIDEBAR</div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={pengguna} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" {...xAxisProps} />
                  <YAxis {...yAxisProps} tickFormatter={(v: number) => v >= 1000 ? `${Math.round(v/1000)}k` : String(v)} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="jmlUser"  name="Jml User"           fill={CHART_COLORS.primary} radius={[3,3,0,0]} />
                  <Bar dataKey="jmlAktif" name="Jml Pengguna Aktif" fill={CHART_COLORS.orange}  radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>

              <div style={{ ...S.secTitle, marginTop: "24px" }}>JUMLAH DOKUMEN YANG DIBUAT DI SIDEBAR</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={pengguna} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" {...xAxisProps} />
                  <YAxis {...yAxisProps} tickFormatter={(v: number) => v >= 1000 ? `${Math.round(v/1000)}k` : String(v)} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="jmlDok" name="Jml Dokumen di SIDEBAR" fill={CHART_COLORS.orange} radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>

              {/* Tabel pengguna & dokumen */}
              <div style={{ overflowX: "auto", marginTop: "16px" }}>
                <table style={S.tbl}>
                  <thead>
                    <tr>
                      <th style={{ ...S.thYL, textAlign: "center" }} colSpan={1 + pengguna.length + emptyMonths.length}>
                        TABEL PENGGUNA DAN DOKUMEN SIDEBAR
                      </th>
                    </tr>
                    <tr>
                      <th style={S.thL}></th>
                      {pengguna.map((d, i) => <th key={i} style={S.th}>{d.month ?? d.bulan}</th>)}
                      {emptyMonths.map(m => <th key={m} style={S.th}>{m}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: "Jml User",                         key: "jmlUser"  },
                      { label: "Jml Pengguna Aktif",               key: "jmlAktif" },
                      { label: "Jml Dokumen dibuat di SIDEBAR",    key: "jmlDok"   },
                    ].map(row => (
                      <tr key={row.key}>
                        <td style={{ ...S.tdL, fontWeight: "600" }}>{row.label}</td>
                        {pengguna.map((d, i) => <td key={i} style={S.td}>{d[row.key] ?? ""}</td>)}
                        {emptyMonths.map(m => <td key={m} style={S.td}></td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* ── CARD 2: CHART TERENDAH & TERTINGGI ──────────────────────── */}
        <div style={S.card}>
          <div style={S.g2}>
            <div>
              <div style={S.secTitle}>PRODUKSI DOKUMEN TERENDAH</div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={pdRendah} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="pd" hide />
                  <YAxis {...yAxisProps} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="jml" name="Jml Dokumen" fill={CHART_COLORS.primary} radius={[3,3,0,0]} label={{ position: "top", fontSize: 9, fill: "#475569" }} />
                </BarChart>
              </ResponsiveContainer>
              <table style={{ ...S.tbl, marginTop: "4px" }}>
                <tbody>
                  <tr>{pdRendah.map((r, i) => <td key={i} style={{ ...S.td, fontSize: "8px", verticalAlign: "top", width: `${100/pdRendah.length}%` }}>{r.pd}</td>)}</tr>
                  <tr>{pdRendah.map((r, i) => <td key={i} style={{ ...S.td, fontWeight: "700" }}>{r.jml}</td>)}</tr>
                </tbody>
              </table>
            </div>
            <div>
              <div style={S.secTitle}>PRODUKSI DOKUMEN TERTINGGI</div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={pdTinggi} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="pd" hide />
                  <YAxis {...yAxisProps} tickFormatter={(v: number) => v >= 1000 ? `${Math.round(v/1000)}k` : String(v)} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="jml" name="Jml Dokumen" fill={CHART_COLORS.primary} radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
              <table style={{ ...S.tbl, marginTop: "4px" }}>
                <tbody>
                  <tr>{pdTinggi.map((r, i) => <td key={i} style={{ ...S.td, fontSize: "8px", verticalAlign: "top", width: `${100/pdTinggi.length}%` }}>{r.pd}</td>)}</tr>
                  <tr>{pdTinggi.map((r, i) => <td key={i} style={{ ...S.td, fontWeight: "700" }}>{r.jml}</td>)}</tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── CARD 3: TABEL PD MENERAPKAN SIDEBAR ─────────────────────── */}
        <div style={S.card}>
          <div style={{ overflowX: "auto" }}>
            <table style={S.tbl}>
              <thead>
                <tr><th style={S.thYL} colSpan={5 + emptyMonths.length}>TABEL PERANGKAT DAERAH YANG MENERAPKAN SIDEBAR</th></tr>
                <tr>
                  <th style={S.thL}></th>
                  <th style={S.th}>Des 2025</th>
                  <th style={S.th}>Jan</th>
                  <th style={S.th}>Feb</th>
                  <th style={S.th}>Mar</th>
                  {emptyMonths.map(m => <th key={m} style={S.th}>{m}</th>)}
                </tr>
              </thead>
              <tbody>
                {pdList.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "white" : "#f8fafc" }}>
                    <td style={S.tdL}>{row[0] as string}</td>
                    <td style={S.td}>{row[1]}</td>
                    <td style={S.td}>{row[2]}</td>
                    <td style={S.td}>{row[3]}</td>
                    <td style={S.td}>{row[4]}</td>
                    {emptyMonths.map(m => <td key={m} style={S.td}></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── CARD 4: SUMMARY TERENDAH & TERTINGGI ────────────────────── */}
        <div style={S.card}>
          <div style={S.g2}>
            <table style={S.tbl}>
              <thead>
                <tr>
                  <th style={S.thYL}>TABEL PD PRODUKSI DOKUMEN TERENDAH</th>
                  <th style={S.thY}>Jml</th>
                </tr>
              </thead>
              <tbody>
                {pdRendah.map((r, i) => <tr key={i}><td style={S.tdL}>{r.pd}</td><td style={S.td}>{r.jml}</td></tr>)}
              </tbody>
            </table>
            <table style={S.tbl}>
              <thead>
                <tr>
                  <th style={S.thYL}>TABEL PD PRODUKSI DOKUMEN TERTINGGI</th>
                  <th style={S.thY}>Jml</th>
                </tr>
              </thead>
              <tbody>
                {pdTinggi.map((r, i) => <tr key={i}><td style={S.tdL}>{r.pd}</td><td style={S.td}>{r.jml}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── CARD 5: JENIS DOKUMEN ────────────────────────────────────── */}
        <div style={S.card}>
          <div style={{ overflowX: "auto" }}>
            <table style={S.tbl}>
              <thead>
                <tr><th style={S.thYL} colSpan={5 + emptyMonths.length}>JENIS DOKUMEN SIDEBAR</th></tr>
                <tr>
                  <th style={S.thL}>Jenis Dokumen</th>
                  <th style={S.th}>2025</th>
                  <th style={S.th}>Jan</th>
                  <th style={S.th}>Feb</th>
                  <th style={S.th}>Mar</th>
                  {emptyMonths.map(m => <th key={m} style={S.th}>{m}</th>)}
                </tr>
              </thead>
              <tbody>
                {jenisDok.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "white" : "#f8fafc" }}>
                    <td style={S.tdL}>{row[0] as string}</td>
                    <td style={S.td}>{row[1] || ""}</td>
                    <td style={S.td}>{row[2] || ""}</td>
                    <td style={S.td}>{row[3] || ""}</td>
                    <td style={S.td}>{row[4] || ""}</td>
                    {emptyMonths.map(m => <td key={m} style={S.td}></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── TOMBOL AKSI ──────────────────────────────────────────────── */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "24px", flexWrap: "wrap" }}>
          <button
            onClick={handleUnduh}
            style={{ background: "#f1f5f9", color: "#475569", border: "1px solid #e2e8f0", padding: "9px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            ↓ Unduh Data
          </button>
          <button
            onClick={() => router.push(`/sidebarjabar/edit?year=${currentYear}&month=${currentMonth}`)}
            style={{ background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d", padding: "9px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            ✎ Edit
          </button>
          <button
            onClick={() => router.push("/sidebarjabar/input")}
            style={{ background: "linear-gradient(135deg, #0f2540, #1d4ed8)", color: "white", border: "none", padding: "9px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            + Isi Form Rekapitulasi
          </button>
        </div>

        {/* ── RIWAYAT DATA ─────────────────────────────────────────────── */}
        <div style={S.card}>
          <div style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", marginBottom: "16px" }}>Riwayat Data {teamLabel}</div>
          {historyYears.map(year => (
            <div key={year} style={{ marginBottom: "10px" }}>
              <button
                onClick={() => toggleYear(year)}
                style={{
                  width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "10px 14px",
                  background: expandedYears[year] ? "#eff6ff" : "#f8fafc",
                  border: "1px solid", borderColor: expandedYears[year] ? "#bfdbfe" : "#e2e8f0",
                  borderRadius: expandedYears[year] ? "10px 10px 0 0" : "10px",
                  cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "13px", fontWeight: "600",
                  color: expandedYears[year] ? "#1d4ed8" : "#334155",
                }}
              >
                <span>{year}</span>
                <span style={{ fontSize: "11px", color: "#94a3b8" }}>{expandedYears[year] ? "▲ Tutup" : "▼ Pilih bulan"}</span>
              </button>
              {expandedYears[year] && (
                <div style={{ border: "1px solid #bfdbfe", borderTop: "none", borderRadius: "0 0 10px 10px", overflow: "hidden" }}>
                  {MONTHS_FULL.map((m, i) => (
                    <div key={m} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 14px", borderBottom: i < 11 ? "1px solid #f1f5f9" : "none", background: "white" }}>
                      <span style={{ fontSize: "12px", color: "#475569", fontWeight: "500" }}>{m} {year}</span>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button
                          onClick={() => router.push(`/sidebarjabar/history/${year}/${i+1}`)}
                          style={{ background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe", padding: "4px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                        >Lihat</button>
                        <button
                          onClick={() => router.push(`/sidebarjabar/edit?year=${year}&month=${i+1}`)}
                          style={{ background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d", padding: "4px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                        >Edit</button>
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