"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend, Cell,
} from "recharts";
import { getReports, exportReport } from "@/services/api";

const MONTHS_FULL = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const MONTHS_SHORT = ["JAN","FEB","MAR","APR","MEI","JUN","JUL","AGS","SEP","OKT","NOV","DES"];

// ─── Dummy Data ────────────────────────────────────────────────────────────

const DUMMY_PD_PERSENTASE = [
  { pd: "Dinas Komunikasi dan Informatika",                                       asnJumlah: 385, jan: 160, feb: 105, mar: 165, persen: 100.00 },
  { pd: "Dinas Pemuda dan Olahraga",                                              asnJumlah: 163, jan: 100, feb: 100, mar: 163, persen: 100.00 },
  { pd: "Dinas Lingkungan Hidup",                                                 asnJumlah: 163, jan: 164, feb: 163, mar: 163, persen: 100.00 },
  { pd: "Dinas Tenaga Kerja dan Transmigrasi",                                    asnJumlah: 354, jan: 106, feb: 105, mar: 354, persen: 100.00 },
  { pd: "Dinas Koperasi dan Usaha Kecil",                                         asnJumlah: 107, jan: 27,  feb: 37,  mar: 107, persen: 100.00 },
  { pd: "Badan Penghubung",                                                       asnJumlah: 37,  jan: 0,   feb: 0,   mar: 37,  persen: 100.00 },
  { pd: "Dinas Kependudukan dan Pencatatan Sipil",                                asnJumlah: 39,  jan: 156, feb: 155, mar: 39,  persen: 100.00 },
  { pd: "Inspektorat Daerah",                                                     asnJumlah: 111, jan: 114, feb: 116, mar: 151, persen: 100.00 },
  { pd: "Sekretariat DPRD",                                                       asnJumlah: 155, jan: 138, feb: 136, mar: 124, persen: 100.00 },
  { pd: "Dinas Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga Berencana", asnJumlah: 74,  jan: 83,  feb: 294, mar: 74,  persen: 100.00 },
  { pd: "Dinas Kelautan dan Perikanan",                                           asnJumlah: 256, jan: 119, feb: 114, mar: 256, persen: 100.00 },
  { pd: "Dinas Pemberdayaan Masyarakat dan Desa",                                 asnJumlah: 90,  jan: 386, feb: 25,  mar: 113, persen: 100.00 },
  { pd: "Dinas Kehutanan",                                                        asnJumlah: 284, jan: 312, feb: 354, mar: 284, persen: 100.00 },
  { pd: "Dinas Perindustrian dan Perdagangan",                                    asnJumlah: 357, jan: 295, feb: 358, mar: 356, persen: 99.72 },
  { pd: "Dinas Sosial",                                                           asnJumlah: 301, jan: 277, feb: 323, mar: 273, persen: 99.72 },
  { pd: "Dinas Sumber Daya Air",                                                  asnJumlah: 330, jan: 435, feb: 309, mar: 308, persen: 99.68 },
  { pd: "Dinas Energi dan Sumber Daya Mineral",                                   asnJumlah: 330, jan: 167, feb: 272, mar: 272, persen: 99.68 },
  { pd: "Dinas Tanaman Pangan dan Hortikultura",                                  asnJumlah: 862, jan: 109, feb: 421, mar: 957, persen: 99.58 },
  { pd: "Dinas Ketahanan Pangan dan Peternakan",                                  asnJumlah: 423, jan: 586, feb: 421, mar: 421, persen: 99.53 },
  { pd: "Dinas Bina Marga dan Penataan Ruang",                                    asnJumlah: 583, jan: 144, feb: 156, mar: 586, persen: 99.49 },
  { pd: "Dinas Perumahan dan Permukiman",                                         asnJumlah: 170, jan: 170, feb: 145, mar: 153, persen: 99.35 },
  { pd: "Badan Kepegawaian Daerah",                                               asnJumlah: 448, jan: 663, feb: 663, mar: 448, persen: 99.10 },
  { pd: "Dinas Pariwisata dan Kebudayaan",                                        asnJumlah: 108, jan: 33,  feb: 33,  mar: 108, persen: 99.08 },
  { pd: "Badan Penanggulangan Bencana Daerah",                                    asnJumlah: 98,  jan: 160, feb: 162, mar: 98,  persen: 98.99 },
  { pd: "Dinas Perkebunan",                                                       asnJumlah: 39808,jan:30701,feb:30697,mar:193, persen: 98.99 },
  { pd: "Dinas Pendidikan",                                                       asnJumlah: 194, jan: 172, feb: 190, mar: 162, persen: 98.78 },
  { pd: "Badan Pengelolaan Keuangan dan Aset Daerah",                             asnJumlah: 194, jan: 172, feb: 190, mar: 162, persen: 98.78 },
  { pd: "Badan Perencanaan Pembangunan Daerah",                                   asnJumlah: 198, jan: 129, feb: 131, mar: 198, persen: 97.37 },
  { pd: "Satuan Polisi Pamong Praja",                                              asnJumlah: 1017,jan: 110, feb: 115, mar: 110, persen: 98.35 },
  { pd: "Dinas Kesehatan",                                                        asnJumlah: 3458,jan: 701, feb: 701, mar: 3366,persen: 97.57 },
  { pd: "Badan Penelitian dan Pengembangan Daerah",                               asnJumlah: 73,  jan: 100, feb: 166, mar: 68,  persen: 93.22 },
  { pd: "Badan Perencanaan Pembangunan Daerah",                                   asnJumlah: 249, jan: 269, feb: 718, mar: 158, persen: 96.93 },
  { pd: "Badan Pendapatan Daerah",                                                asnJumlah: 717, jan: 0,   feb: 0,   mar: 714, persen: 99.58 },
  { pd: "Sekretariat Daerah",                                                     asnJumlah: 62,  jan: 3187,feb: 3095,mar: 56,  persen: 90.32 },
  { pd: "Dinas Perhubungan",                                                      asnJumlah: 282, jan: 0,   feb: 0,   mar: 282, persen: 100.00 },
  { pd: "Badan Pengembangan Sumber Daya Manusia",                                 asnJumlah: 446, jan: 130, feb: 133, mar: 446, persen: 99.32 },
  { pd: "Badan Kesatuan Bangsa dan Politik",                                       asnJumlah: 62,  jan: 0,   feb: 0,   mar: 56,  persen: 95.16 },
  { pd: "Dinas Perpustakaan dan Kearsipan Daerah",                                asnJumlah: 282, jan: 0,   feb: 0,   mar: 282, persen: 100.00 },
];

const DUMMY_TOTAL_PENGGUNA = [
  { label: "JUMLAH ASN", jumlah: 51523 },
  { label: "Jan",        jumlah: 51365 },
  { label: "Feb",        jumlah: 50830 },
  { label: "Mar",        jumlah: 50961 },
];

const DUMMY_APLIKASI = [
  { period: "2025", jumlah: 15 },
  { period: "Jan",  jumlah: 15 },
  { period: "Feb",  jumlah: 16 },
  { period: "Mar",  jumlah: 16 },
];

const DUMMY_PENGGUNA_TABEL = [
  { period: "2025", jumlah: 51063 },
  { period: "Jan",  jumlah: 51365 },
  { period: "Feb",  jumlah: 50830 },
  { period: "Mar",  jumlah: 50963 },
];

const CHART_COLORS = { primary: "#1d4ed8", orange: "#f97316" };

// ─── Component ─────────────────────────────────────────────────────────────

export default function DashboardSmart() {
  const router = useRouter();
  const team       = "SMART Jabar";
  const teamLabel  = "SMART Jabar";
  const teamBEName = "SMART Jabar";

  const currentYear  = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  const [pdPersentase,    setPdPersentase]    = useState<any[]>(DUMMY_PD_PERSENTASE);
  const [totalPengguna,   setTotalPengguna]   = useState<any[]>(DUMMY_TOTAL_PENGGUNA);
  const [aplikasi,        setAplikasi]        = useState<any[]>(DUMMY_APLIKASI);
  const [penggunaTabel,   setPenggunaTabel]   = useState<any[]>(DUMMY_PENGGUNA_TABEL);
  const [loading,         setLoading]         = useState(true);
  const [isDummy,         setIsDummy]         = useState(false);
  const [expandedYears,   setExpandedYears]   = useState<Record<number, boolean>>({});

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getReports(teamBEName);
        setPdPersentase(  data?.pdPersentase  || DUMMY_PD_PERSENTASE);
        setTotalPengguna( data?.totalPengguna || DUMMY_TOTAL_PENGGUNA);
        setAplikasi(      data?.aplikasi      || DUMMY_APLIKASI);
        setPenggunaTabel( data?.penggunaTabel || DUMMY_PENGGUNA_TABEL);
        setIsDummy(false);
      } catch {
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

  const handleUnduh = async (year?: number, month?: number) => {
    try {
      const blob = await exportReport(team, year ?? currentYear);
      const url  = window.URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href     = url;
      a.download = `APTIKA_Tools_${teamLabel}_${year ?? currentYear}${month ? `_${month}` : ""}.csv`;
      a.click();
    } catch {
      alert("Gagal mengunduh. Pastikan BE aktif.");
    }
  };

  // months with data vs empty
  const filledMonths = MONTHS_SHORT.slice(0, aplikasi.length - 1);
  const emptyMonths  = MONTHS_SHORT.slice(aplikasi.length - 1);

  // ── Styles ──────────────────────────────────────────────────────────────
  const S = {
    page:     { fontFamily: "'Plus Jakarta Sans', sans-serif", padding: "28px", maxWidth: "1200px" } as React.CSSProperties,
    card:     { backgroundColor: "white", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "20px 24px", marginBottom: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" } as React.CSSProperties,
    badge:    { display: "block", backgroundColor: "#fbbf24", color: "#78350f", fontSize: "11px", fontWeight: "700", padding: "10px 14px", borderRadius: "6px", letterSpacing: "0.5px", marginBottom: "14px", textAlign: "center" as const } as React.CSSProperties,
    secTitle: { fontSize: "12px", fontWeight: "700", color: "#0f172a", textAlign: "center" as const, textTransform: "uppercase" as const, lineHeight: 1.6, marginBottom: "14px" } as React.CSSProperties,
    tbl:      { width: "100%", borderCollapse: "collapse" as const, fontSize: "10px" } as React.CSSProperties,
    th:       { backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "5px 7px", fontWeight: "700", color: "#475569", textAlign: "center" as const, fontSize: "9px" } as React.CSSProperties,
    thL:      { backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "5px 7px", fontWeight: "700", color: "#475569", textAlign: "left"   as const, fontSize: "9px" } as React.CSSProperties,
    thY:      { backgroundColor: "#fbbf24", border: "1px solid #e2e8f0", padding: "5px 7px", fontWeight: "700", color: "#78350f", textAlign: "center" as const, fontSize: "9px" } as React.CSSProperties,
    thYL:     { backgroundColor: "#fbbf24", border: "1px solid #e2e8f0", padding: "5px 7px", fontWeight: "700", color: "#78350f", textAlign: "left"   as const, fontSize: "9px" } as React.CSSProperties,
    td:       { border: "1px solid #e2e8f0", padding: "4px 7px", textAlign: "center" as const, color: "#334155", fontSize: "10px" } as React.CSSProperties,
    tdL:      { border: "1px solid #e2e8f0", padding: "4px 7px", color: "#334155", fontSize: "10px" } as React.CSSProperties,
    g2:       { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" } as React.CSSProperties,
  };

  const tooltipStyle = { fontSize: 11, borderRadius: 8, border: "1px solid #e2e8f0" };
  const xAxisProps   = { tick: { fontSize: 9, fill: "#64748b" }, axisLine: false, tickLine: false };
  const yAxisProps   = { tick: { fontSize: 9, fill: "#64748b" }, axisLine: false, tickLine: false };

  const btnUnduh: React.CSSProperties  = { background: "#f1f5f9", color: "#475569", border: "1px solid #e2e8f0", padding: "6px 14px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif" };
  const btnEdit: React.CSSProperties   = { background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d", padding: "6px 14px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif" };
  const btnUnduhSm: React.CSSProperties = { ...btnUnduh, padding: "4px 12px" };
  const btnEditSm: React.CSSProperties  = { ...btnEdit,  padding: "4px 12px" };

  // horizontal bar chart data — sorted ascending by persen
  const barData = [...pdPersentase].sort((a, b) => a.persen - b.persen);

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');`}</style>
      <div style={S.page}>

        {/* ── HEADER ─────────────────────────────────────────────────── */}
        <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.4px" }}>{teamLabel}</div>
        <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px", marginBottom: "24px" }}>APTIKA Tools · Dashboard Rekap Data · {currentYear}</div>

        {/* ── CARD 1: Data Bulan Lalu ─────────────────────────────────── */}
        <div style={S.card}>
          <div style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", marginBottom: "14px" }}>Data Bulan Lalu</div>

          {loading ? (
            <div style={{ height: 300, display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", fontSize: "13px" }}>Memuat data...</div>
          ) : (
            <>
              {/* Horizontal bar chart — persentase per PD */}
              <div style={S.secTitle}>PENGGUNA SMARTJABAR</div>
              <ResponsiveContainer width="100%" height={barData.length * 24 + 20}>
                <BarChart
                  data={barData}
                  layout="vertical"
                  margin={{ top: 4, right: 50, left: 4, bottom: 4 }}
                  barSize={11}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} {...xAxisProps} tickFormatter={(v: any) => `${v}%`} />
                  <YAxis
                    type="category"
                    dataKey="pd"
                    tick={{ fontSize: 8, fill: "#475569" }}
                    axisLine={false}
                    tickLine={false}
                    width={320}
                    tickFormatter={(v: string) => v.length > 45 ? v.slice(0, 45) + "…" : v}
                  />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [`${v}%`, "Persentase"]} />
                  <Bar dataKey="persen" fill={CHART_COLORS.primary} radius={[0,3,3,0]}>
                    {barData.map((_, i) => <Cell key={i} fill={CHART_COLORS.primary} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </>
          )}
        </div>

        {/* ── CARD 2: Total Pengguna SmartJabar bar chart ─────────────── */}
        <div style={S.card}>
          <div style={S.secTitle}>TOTAL PENGGUNA SMARTJABAR</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={totalPengguna} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="label" {...xAxisProps} />
              <YAxis {...yAxisProps} domain={[50400, 51600]} tickFormatter={(v: any) => v >= 1000 ? `${Math.round(v/1000)}k` : String(v)} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="jumlah" name="TOTAL PENGGUNA SMARTJABAR" fill={CHART_COLORS.primary} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          {/* Tabel nilai di bawah chart */}
          <table style={{ ...S.tbl, marginTop: "4px" }}>
            <tbody>
              <tr>
                <td style={{ ...S.tdL, fontSize: "9px", fontWeight: "600", whiteSpace: "nowrap" as const }}>■ TOTAL PENGGUNA SMARTJABAR</td>
                {totalPengguna.map((d, i) => <td key={i} style={S.td}>{d.jumlah}</td>)}
              </tr>
            </tbody>
          </table>
        </div>

        {/* ── CARD 3: Tabel Presentase per PD ─────────────────────────── */}
        <div style={S.card}>
          <div style={{ overflowX: "auto" }}>
            <table style={S.tbl}>
              <thead>
                <tr>
                  <th style={{ ...S.thYL, textAlign: "center" }} colSpan={3 + MONTHS_SHORT.length + 1}>
                    PRESENTASE PENGGUNA SMART JABAR PADA PD
                  </th>
                </tr>
                <tr>
                  <th style={{ ...S.th, width: "24px" }}>No</th>
                  <th style={S.thL}>OPD</th>
                  <th style={S.th}>JUMLAH ASN</th>
                  {MONTHS_SHORT.map(m => <th key={m} style={S.th}>{m}</th>)}
                  <th style={{ ...S.th, backgroundColor: "#fbbf24", color: "#78350f" }}>% PENGGUNA</th>
                </tr>
              </thead>
              <tbody>
                {pdPersentase.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "white" : "#f8fafc" }}>
                    <td style={{ ...S.td, color: "#94a3b8" }}>{i + 1}</td>
                    <td style={S.tdL}>{row.pd}</td>
                    <td style={S.td}>{row.asnJumlah}</td>
                    <td style={S.td}>{row.jan || ""}</td>
                    <td style={S.td}>{row.feb || ""}</td>
                    <td style={S.td}>{row.mar || ""}</td>
                    {/* APR–DES empty */}
                    {MONTHS_SHORT.slice(3).map(m => <td key={m} style={S.td}></td>)}
                    <td style={{ ...S.td, fontWeight: "700", color: row.persen >= 100 ? "#16a34a" : "#1d4ed8" }}>
                      {row.persen?.toFixed(2)}
                    </td>
                  </tr>
                ))}
                {/* Total row */}
                <tr style={{ background: "#fbbf24" }}>
                  <td style={{ ...S.td, fontWeight: "700" }} colSpan={2}>TOTAL PENGGUNA SMARTJABAR</td>
                  <td style={{ ...S.td, fontWeight: "700" }}>{pdPersentase.reduce((s, r) => s + (r.asnJumlah || 0), 0)}</td>
                  <td style={{ ...S.td, fontWeight: "700" }}>{pdPersentase.reduce((s, r) => s + (r.jan || 0), 0)}</td>
                  <td style={{ ...S.td, fontWeight: "700" }}>{pdPersentase.reduce((s, r) => s + (r.feb || 0), 0)}</td>
                  <td style={{ ...S.td, fontWeight: "700" }}>{pdPersentase.reduce((s, r) => s + (r.mar || 0), 0)}</td>
                  {MONTHS_SHORT.slice(3).map(m => <td key={m} style={{ ...S.td, fontWeight: "700" }}></td>)}
                  <td style={{ ...S.td, fontWeight: "700" }}>99%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ── CARD 4: Aplikasi Tergabung + Pengguna ───────────────────── */}
        <div style={S.card}>
          <div style={S.g2}>
            {/* Aplikasi Tergabung */}
            <div>
              <div style={S.secTitle}>APLIKASI TERGABUNG SMARTJABAR</div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={aplikasi} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="period" {...xAxisProps} />
                  <YAxis {...yAxisProps} domain={[14.4, 16.2]} ticks={[14.4,14.6,14.8,15,15.2,15.4,15.6,15.8,16,16.2]} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="jumlah" name="Jumlah" fill={CHART_COLORS.primary} radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
              <table style={{ ...S.tbl, marginTop: "4px" }}>
                <tbody>
                  <tr>
                    <td style={{ ...S.tdL, fontSize: "9px", fontWeight: "600" }}>■ Jumlah</td>
                    {aplikasi.map((d, i) => <td key={i} style={S.td}>{d.jumlah}</td>)}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pengguna SmartJabar */}
            <div>
              <div style={S.secTitle}>PENGGUNA SMARTJABAR</div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={penggunaTabel} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="period" {...xAxisProps} />
                  <YAxis {...yAxisProps} domain={[50500, 51500]} tickFormatter={(v: any) => v >= 1000 ? `${Math.round(v/100)*100}` : String(v)} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="jumlah" name="Jumlah Pengguna" fill={CHART_COLORS.primary} radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
              <table style={{ ...S.tbl, marginTop: "4px" }}>
                <tbody>
                  <tr>
                    <td style={{ ...S.tdL, fontSize: "9px", fontWeight: "600" }}>■ Jumlah Pengguna</td>
                    {penggunaTabel.map((d, i) => <td key={i} style={S.td}>{d.jumlah}</td>)}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 2 tabel berdampingan di bawah */}
          <div style={{ ...S.g2, marginTop: "24px" }}>
            <table style={S.tbl}>
              <thead>
                <tr><th style={S.thYL} colSpan={2}>Aplikasi Tergabung SmartJabar</th></tr>
                <tr>
                  <th style={S.thL}></th>
                  <th style={S.th}>Jumlah</th>
                </tr>
              </thead>
              <tbody>
                {["2025","Jan","Feb","Mar","Apr","Mei","Juni","Juli","Agst","Sept","Okt","Nov","Des"].map((p, i) => {
                  const found = aplikasi.find(d => d.period === p);
                  return (
                    <tr key={i} style={{ background: i % 2 === 0 ? "white" : "#f8fafc" }}>
                      <td style={S.tdL}>{p}</td>
                      <td style={S.td}>{found?.jumlah ?? ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <table style={S.tbl}>
              <thead>
                <tr><th style={S.thYL} colSpan={2}>Jumlah Pengguna SmartJabar</th></tr>
                <tr>
                  <th style={S.thL}></th>
                  <th style={S.th}>Jumlah Pengguna</th>
                </tr>
              </thead>
              <tbody>
                {["2025","Jan","Feb","Mar","Apr","Mei","Juni","Juli","Agst","Sept","Okt","Nov","Des"].map((p, i) => {
                  const found = penggunaTabel.find(d => d.period === p);
                  return (
                    <tr key={i} style={{ background: i % 2 === 0 ? "white" : "#f8fafc" }}>
                      <td style={S.tdL}>{p}</td>
                      <td style={S.td}>{found?.jumlah ?? ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── FORM DATA BULAN INI ───────────────────────────────────────── */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
          <span style={{ fontSize: "12px", fontWeight: "600", color: "#475569", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Form Data Bulan Ini</span>
          <span style={{ background: "#dcfce7", color: "#166534", fontSize: "11px", fontWeight: "700", padding: "3px 10px", borderRadius: "999px" }}>✓ Sudah Diisi</span>
          <button
            onClick={() => router.push(`/smartjabar/edit?year=${currentYear}&month=${currentMonth}`)}
            style={{ background: "#fef3c7", color: "#92400e", fontSize: "11px", fontWeight: "700", padding: "3px 10px", borderRadius: "999px", border: "none", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
          >
            Edit
          </button>
        </div>

        {/* ── TOMBOL AKSI ──────────────────────────────────────────────── */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "24px", flexWrap: "wrap" }}>
          <button
            onClick={() => handleUnduh()}
            style={{ background: "#f1f5f9", color: "#475569", border: "1px solid #e2e8f0", padding: "9px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
          >
            ↓ Unduh Data
          </button>
          <button
            onClick={() => router.push(`/smartjabar/edit?year=${currentYear}&month=${currentMonth}`)}
            style={{ background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d", padding: "9px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
          >
            ✎ Edit
          </button>
          <button
            onClick={() => router.push("/smartjabar/input")}
            style={{ background: "linear-gradient(135deg, #0f2540, #1d4ed8)", color: "white", border: "none", padding: "9px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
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
                  {MONTHS_SHORT.map((m, i) => (
                    <div key={m} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 14px", borderBottom: i < 11 ? "1px solid #f1f5f9" : "none", background: "white" }}>
                      <span style={{ fontSize: "12px", color: "#475569", fontWeight: "500" }}>{m} {year}</span>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button
                          onClick={() => router.push(`/smartjabar/history/${year}/${i+1}`)}
                          style={{ background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe", padding: "4px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
                        >
                          Lihat
                        </button>
                        <button
                          onClick={() => router.push(`/smartjabar/edit?year=${year}&month=${i+1}`)}
                          style={{ background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d", padding: "4px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
                        >
                          Edit
                        </button>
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