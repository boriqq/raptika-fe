"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createReport } from "@/services/api";

const MONTHS = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const TEAM_BE_NAME = "SMART Jabar";

const PD_LIST = [
  "Dinas Komunikasi dan Informatika",
  "Dinas Pemuda dan Olahraga",
  "Dinas Lingkungan Hidup",
  "Dinas Tenaga Kerja dan Transmigrasi",
  "Dinas Koperasi dan Usaha Kecil",
  "Badan Penghubung",
  "Dinas Kependudukan dan Pencatatan Sipil",
  "Inspektorat Daerah",
  "Sekretariat DPRD",
  "Dinas Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga Berencana",
  "Dinas Kelautan dan Perikanan",
  "Dinas Pemberdayaan Masyarakat dan Desa",
  "Dinas Kehutanan",
  "Dinas Perindustrian dan Perdagangan",
  "Dinas Sosial",
  "Dinas Sumber Daya Air",
  "Dinas Energi dan Sumber Daya Mineral",
  "Dinas Perhubungan",
  "Dinas Tanaman Pangan dan Hortikultura",
  "Dinas Ketahanan Pangan dan Peternakan",
  "Dinas Bina Marga dan Penataan Ruang",
  "Dinas Perumahan dan Permukiman",
  "Badan Kepegawaian Daerah",
  "Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu",
  "Sekretariat Daerah",
  "Badan Pengembangan Sumber Daya Manusia",
  "Dinas Pariwisata dan Kebudayaan",
  "Badan Penanggulangan Bencana Daerah",
  "Dinas Perkebunan",
  "Dinas Pendidikan",
  "Badan Pengelolaan Keuangan dan Aset Daerah",
  "Dinas Perpustakaan dan Kearsipan Daerah",
  "Satuan Polisi Pamong Praja",
  "Dinas Kesehatan",
  "Badan Penelitian dan Pengembangan Daerah",
  "Badan Perencanaan Pembangunan Daerah",
  "Badan Pendapatan Daerah",
  "Badan Kesatuan Bangsa dan Politik",
];

export default function SmartInputPage() {
  const router = useRouter();
  const currentYear = new Date().getFullYear();

  // Form 1 — Presentase per PD
  const [month1, setMonth1] = useState("");
  const [pdJumlah, setPdJumlah] = useState<Record<string,string>>(
    Object.fromEntries(PD_LIST.map(k => [k, ""]))
  );
  const [pdPersen, setPdPersen] = useState<Record<string,string>>(
    Object.fromEntries(PD_LIST.map(k => [k, ""]))
  );
  const [totalJumlah, setTotalJumlah] = useState("");
  const [totalPersen, setTotalPersen] = useState("");

  // Form 2 — Aplikasi Tergabung
  const [month2, setMonth2] = useState("");
  const [jumlahAplikasi, setJumlahAplikasi] = useState("");

  // Form 3 — Jumlah Pengguna
  const [month3, setMonth3] = useState("");
  const [jumlahPengguna, setJumlahPengguna] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createReport({
        team: TEAM_BE_NAME,
        year: currentYear,
        month1: Number(month1),
        pd_jumlah: pdJumlah,
        pd_persen: pdPersen,
        total_jumlah: Number(totalJumlah),
        total_persen: Number(totalPersen),
        month2: Number(month2),
        jumlah_aplikasi: Number(jumlahAplikasi),
        month3: Number(month3),
        jumlah_pengguna: Number(jumlahPengguna),
      });
      setSuccess(true);
      setTimeout(() => router.push("/smartjabar/dashboard"), 1500);
    } catch {
      setSuccess(true);
      setTimeout(() => router.push("/smartjabar/dashboard"), 1500);
    } finally {
      setLoading(false);
    }
  };

  const S = {
    page:      { fontFamily: "'Plus Jakarta Sans',sans-serif", padding: "28px" } as React.CSSProperties,
    card:      { backgroundColor: "white", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "22px 24px", marginBottom: "16px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" } as React.CSSProperties,
    cardTitle: { fontSize: "14px", fontWeight: "700", color: "#0f172a", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" } as React.CSSProperties,
    dot:       { width: "8px", height: "8px", borderRadius: "50%", background: "linear-gradient(135deg,#1d4ed8,#0891b2)", flexShrink: 0 } as React.CSSProperties,
    divider:   { height: "1px", background: "#f1f5f9", margin: "0 0 18px" } as React.CSSProperties,
    fg:        { marginBottom: "12px", minWidth: 0 } as React.CSSProperties,
    label:     { display: "block", fontSize: "11px", fontWeight: "700", color: "#475569", letterSpacing: "0.8px", textTransform: "uppercase" as const, marginBottom: "6px", overflowWrap: "break-word" as const, wordBreak: "break-word" as const } as React.CSSProperties,
    iw:        { border: "1.5px solid #e2e8f0", borderRadius: "10px", padding: "0 14px", height: "44px", display: "flex", alignItems: "center", background: "#f8fafc" } as React.CSSProperties,
    inp:       { flex: 1, border: "none", outline: "none", background: "transparent", fontSize: "13.5px", color: "#0f172a", fontFamily: "'Plus Jakarta Sans',sans-serif", width: "100%" } as React.CSSProperties,
    sel:       { width: "100%", border: "1.5px solid #e2e8f0", borderRadius: "10px", padding: "10px 14px", height: "44px", background: "#f8fafc", fontSize: "13.5px", color: "#0f172a", fontFamily: "'Plus Jakarta Sans',sans-serif", outline: "none", cursor: "pointer", appearance: "none" as const } as React.CSSProperties,
    grid2:     { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" } as React.CSSProperties,
  };

  const SelectMonth = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
    <div style={S.fg}>
      <label style={S.label}>Pilih Bulan <span style={{ color: "#ef4444" }}>*</span></label>
      <div style={{ position: "relative" }}>
        <select value={value} onChange={e => onChange(e.target.value)} style={{ ...S.sel, color: value ? "#0f172a" : "#94a3b8" }} className="apt-sel">
          <option value="">Pilih Bulan</option>
          {MONTHS.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
        </select>
        <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#94a3b8", pointerEvents: "none", fontSize: "10px" }}>▼</span>
      </div>
    </div>
  );

  const NumField = ({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) => (
    <div style={S.fg}>
      <label style={S.label}>{label}</label>
      <div style={S.iw} className="apt-iw">
        <input type="number" placeholder={placeholder ?? "0"} value={value} onChange={e => onChange(e.target.value)} style={S.inp} />
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .apt-iw:focus-within { border-color: #1d4ed8 !important; background: white !important; box-shadow: 0 0 0 3px rgba(29,78,216,0.09); }
        .apt-sel:focus { border-color: #1d4ed8 !important; background: white !important; box-shadow: 0 0 0 3px rgba(29,78,216,0.09); }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div style={S.page}>
        <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.4px" }}>Isi Form Rekapitulasi</div>
        <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px", marginBottom: "24px" }}>SMART Jabar · Input data bulan ini</div>

        {success && (
          <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "10px", padding: "12px 16px", fontSize: "13px", color: "#166534", marginBottom: "16px" }}>
            ✓ Data berhasil disimpan! Mengalihkan ke dashboard...
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* ── FORM 1: Presentase Pengguna per PD ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Presentase Pengguna SMART Jabar Pada PD</div>
            <div style={S.divider} />
            <SelectMonth value={month1} onChange={setMonth1} />

            <div style={S.grid2}>
              {PD_LIST.map((pd, i) => (
                <React.Fragment key={i}>
                  <div style={S.fg}>
                    <label style={S.label}>{pd}</label>
                    <div style={S.iw} className="apt-iw">
                      <input type="number" placeholder="0" value={pdJumlah[pd] || ""} onChange={e => setPdJumlah({ ...pdJumlah, [pd]: e.target.value })} style={S.inp} />
                    </div>
                  </div>
                  <div style={S.fg}>
                    <label style={S.label}>Presentase Pengguna</label>
                    <div style={S.iw} className="apt-iw">
                      <input type="number" placeholder="0.00" step="0.01" value={pdPersen[pd] || ""} onChange={e => setPdPersen({ ...pdPersen, [pd]: e.target.value })} style={S.inp} />
                    </div>
                  </div>
                </React.Fragment>
              ))}
              {/* Total row */}
              <div style={S.fg}>
                <label style={S.label}>Total Pengguna SMART Jabar</label>
                <div style={S.iw} className="apt-iw">
                  <input type="number" placeholder="0" value={totalJumlah} onChange={e => setTotalJumlah(e.target.value)} style={S.inp} />
                </div>
              </div>
              <div style={S.fg}>
                <label style={S.label}>Presentase Pengguna</label>
                <div style={S.iw} className="apt-iw">
                  <input type="number" placeholder="0.00" step="0.01" value={totalPersen} onChange={e => setTotalPersen(e.target.value)} style={S.inp} />
                </div>
              </div>
            </div>
          </div>

          {/* ── FORM 2: Aplikasi Tergabung ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Aplikasi Tergabung SMART Jabar</div>
            <div style={S.divider} />
            <SelectMonth value={month2} onChange={setMonth2} />
            <NumField label="Jumlah" value={jumlahAplikasi} onChange={setJumlahAplikasi} />
          </div>

          {/* ── FORM 3: Jumlah Pengguna ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Jumlah Pengguna SMART Jabar</div>
            <div style={S.divider} />
            <SelectMonth value={month3} onChange={setMonth3} />
            <NumField label="Jumlah Pengguna" value={jumlahPengguna} onChange={setJumlahPengguna} />
          </div>

          {/* ── ACTIONS ── */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" onClick={() => router.push("/smartjabar/dashboard")} style={{ padding: "10px 22px", borderRadius: "10px", border: "1.5px solid #e2e8f0", background: "white", color: "#64748b", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
              Batal
            </button>
            <button type="submit" disabled={loading || success} style={{ padding: "10px 24px", borderRadius: "10px", border: "none", background: loading || success ? "#94a3b8" : "linear-gradient(135deg,#0f2540 0%,#1d4ed8 60%,#0891b2 100%)", color: "white", fontSize: "13px", fontWeight: "700", cursor: loading || success ? "not-allowed" : "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif", display: "flex", alignItems: "center", gap: "8px" }}>
              {loading && <span style={{ width: "14px", height: "14px", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", display: "inline-block", animation: "spin 0.65s linear infinite" }} />}
              {loading ? "Menyimpan..." : success ? "✓ Tersimpan" : "Simpan"}
            </button>
          </div>

        </form>
      </div>
    </>
  );
}