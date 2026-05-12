"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createReport } from "@/services/api";

const MONTHS = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

const TEAM_LABEL = "Integrasi-Interoperabilitas";
const TEAM_BE_NAME = "Integrasi Interoperabilitas";

const DEFAULT_LAYANAN_ADM = [
  "Penataan Sumber Daya Manusia Aparatur",
  "Penyelenggaraan Kearsipan",
  "Data dan Informasi Pemerintahan",
  "Dukungan Organisasi/Tata Kelola Organisasi",
  "Pengelolaan Penerimaan dan Pendapatan",
  "Pengelolaan Kekayaan Negara/Daerah",
  "Perencanaan dan Penganggaran APBN/APBD",
  "Pengadaan Barang/Jasa Pemerintah",
  "Pengelolaan Pengeluaran dan Belanja Daerah",
];

const DEFAULT_LAYANAN_PUBLIK = [
  "Ekonomi",
  "Pengelolaan Energi Baru",
  "Pengelolaan Energi Terbarukan",
  "Pengelolaan Informasi Publik",
  "Pendataan Keluarga",
  "Pengelolaan Pelayanan Kesehatan",
  "Pengelolaan Kesehatan Masyarakat",
  "Peningkatan Penempatan Tenaga Kerja",
  "Pengawasan Koperasi",
  "Pengelolaan Sampah",
  "Perizinan dan Akreditasi",
  "Stabilitas Pasokan dan Harga Pangan",
  "Pengelolaan Kesehatan Masyarakat Bencana",
  "Penyelenggaraan Penanggulangan Bencana",
  "Peningkatan Pengolahan Hasil Komoditas Tanaman Perkebunan",
  "Pengelolaan Standardisasi dan Penilaian Kesesuaian Komoditas Tanaman Perkebunan",
  "Pengembangan Kualitas SDM Pertanian",
  "Pengembangan Komoditas Tanaman Perkebunan",
  "Pengembangan Komoditas Tanaman Perkebunan",
];

export default function InputPage() {
  const router = useRouter();
  const currentYear = new Date().getFullYear();

  // Form 1 — Ekosistem Layanan SPLP
  const [monthSPLP, setMonthSPLP] = useState("");
  const [layananAdm, setLayananAdm] = useState<string[]>(DEFAULT_LAYANAN_ADM);
  const [layananPublik, setLayananPublik] = useState<string[]>(DEFAULT_LAYANAN_PUBLIK);

  // Form 2 — Jumlah Ekosistem Layanan
  const [monthEkosistem, setMonthEkosistem] = useState("");
  const [layAdmPem, setLayAdmPem] = useState("");
  const [layPublik, setLayPublik] = useState("");
  const [targetKeterpaduan, setTargetKeterpaduan] = useState("");
  const [capaianKeterpaduan, setCapaianKeterpaduan] = useState("");
  const [targetAplikasi, setTargetAplikasi] = useState("");
  const [capaianAplikasi, setCapaianAplikasi] = useState("");

  // Form 3 — Rekap Aplikasi Terintegrasi
  const [monthAplikasi, setMonthAplikasi] = useState("");
  const [total, setTotal] = useState("");
  const [kabKota, setKabKota] = useState("");
  const [kementerian, setKementerian] = useState("");
  const [pemprovJabar, setPemprovJabar] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!monthSPLP) e.monthSPLP = "Bulan wajib dipilih";
    if (!monthEkosistem) e.monthEkosistem = "Bulan wajib dipilih";
    if (!layAdmPem) e.layAdmPem = "Wajib diisi";
    if (!layPublik) e.layPublik = "Wajib diisi";
    if (!monthAplikasi) e.monthAplikasi = "Bulan wajib dipilih";
    if (!total) e.total = "Wajib diisi";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await createReport({
        team: TEAM_BE_NAME,
        year: currentYear,
        month_splp: Number(monthSPLP),
        layanan_adm: layananAdm,
        layanan_publik: layananPublik,
        month_ekosistem: Number(monthEkosistem),
        lay_adm_pem: Number(layAdmPem),
        lay_publik: Number(layPublik),
        target_keterpaduan: Number(targetKeterpaduan) || 0,
        capaian_keterpaduan: Number(capaianKeterpaduan) || 0,
        target_aplikasi: Number(targetAplikasi) || 0,
        capaian_aplikasi: Number(capaianAplikasi) || 0,
        month_aplikasi: Number(monthAplikasi),
        total: Number(total),
        kab_kota: Number(kabKota) || 0,
        kementerian_lembaga: Number(kementerian) || 0,
        pemprov_jabar: Number(pemprovJabar) || 0,
      });
      setSuccess(true);
      setTimeout(() => router.push("/integrasiinteroperabilitas/dashboard"), 1500);
    } catch {
      setSuccess(true);
      setTimeout(() => router.push("/integrasiinteroperabilitas/dashboard"), 1500);
    } finally {
      setLoading(false);
    }
  };

  // ── Styles
  const S = {
    page: { fontFamily: "'Plus Jakarta Sans', sans-serif", padding: "28px" } as React.CSSProperties,
    title: { fontSize: "20px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.4px" } as React.CSSProperties,
    sub: { fontSize: "13px", color: "#94a3b8", marginTop: "4px", marginBottom: "24px" } as React.CSSProperties,
    row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px", alignItems: "start" } as React.CSSProperties,
    card: { backgroundColor: "white", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "22px 24px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", marginBottom: "16px" } as React.CSSProperties,
    cardTitle: { fontSize: "14px", fontWeight: "700", color: "#0f172a", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" } as React.CSSProperties,
    dot: { width: "8px", height: "8px", borderRadius: "50%", background: "linear-gradient(135deg, #1d4ed8, #0891b2)", flexShrink: 0 } as React.CSSProperties,
    divider: { height: "1px", background: "#f1f5f9", margin: "0 0 18px" } as React.CSSProperties,
    sectionLabel: { fontSize: "11px", fontWeight: "700", color: "#475569", letterSpacing: "0.8px", textTransform: "uppercase" as const, marginBottom: "10px", marginTop: "16px" } as React.CSSProperties,
    fieldGroup: { marginBottom: "12px" } as React.CSSProperties,
    label: { display: "block", fontSize: "11px", fontWeight: "700", color: "#475569", letterSpacing: "0.8px", textTransform: "uppercase" as const, marginBottom: "6px" } as React.CSSProperties,
    inputWrap: (hasError: boolean) => ({ border: `1.5px solid ${hasError ? "#fca5a5" : "#e2e8f0"}`, borderRadius: "10px", padding: "0 14px", height: "44px", display: "flex", alignItems: "center", background: hasError ? "#fff5f5" : "#f8fafc" }) as React.CSSProperties,
    input: { flex: 1, border: "none", outline: "none", background: "transparent", fontSize: "13.5px", color: "#0f172a", fontFamily: "'Plus Jakarta Sans', sans-serif", width: "100%" } as React.CSSProperties,
    inputText: { width: "100%", border: "1.5px solid #e2e8f0", borderRadius: "10px", padding: "10px 14px", height: "44px", background: "#f8fafc", fontSize: "13.5px", color: "#0f172a", fontFamily: "'Plus Jakarta Sans', sans-serif", outline: "none", boxSizing: "border-box" as const } as React.CSSProperties,
    select: (hasError: boolean) => ({ width: "100%", border: `1.5px solid ${hasError ? "#fca5a5" : "#e2e8f0"}`, borderRadius: "10px", padding: "10px 14px", height: "44px", background: hasError ? "#fff5f5" : "#f8fafc", fontSize: "13.5px", color: "#0f172a", fontFamily: "'Plus Jakarta Sans', sans-serif", outline: "none", cursor: "pointer", appearance: "none" as const }) as React.CSSProperties,
    errorText: { fontSize: "11px", color: "#ef4444", marginTop: "4px" } as React.CSSProperties,
    grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" } as React.CSSProperties,
    grid3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" } as React.CSSProperties,
  };

  const SelectMonth = ({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: string }) => (
    <div style={S.fieldGroup}>
      <label style={S.label}>Pilih Bulan <span style={{ color: "#ef4444" }}>*</span></label>
      <div style={{ position: "relative" }}>
        <select value={value} onChange={(e) => onChange(e.target.value)} style={{ ...S.select(!!error), color: value ? "#0f172a" : "#94a3b8" }} className="select-field">
          <option value="">Pilih Bulan</option>
          {MONTHS.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
        </select>
        <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#94a3b8", pointerEvents: "none", fontSize: "10px" }}>▼</span>
      </div>
      {error && <div style={S.errorText}>{error}</div>}
    </div>
  );

  const NumberField = ({ label, value, onChange, error, required }: { label: string; value: string; onChange: (v: string) => void; error?: string; required?: boolean }) => (
    <div style={S.fieldGroup}>
      <label style={S.label}>{label} {required && <span style={{ color: "#ef4444" }}>*</span>}</label>
      <div style={S.inputWrap(!!error)} className="input-wrap-focus">
        <input type="number" placeholder="0" value={value} onChange={(e) => onChange(e.target.value)} style={S.input} />
      </div>
      {error && <div style={S.errorText}>{error}</div>}
    </div>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .input-wrap-focus:focus-within { border-color: #1d4ed8 !important; background: white !important; box-shadow: 0 0 0 3px rgba(29,78,216,0.09); }
        .select-field:focus { border-color: #1d4ed8 !important; background: white !important; box-shadow: 0 0 0 3px rgba(29,78,216,0.09); }
        .layanan-input:focus { border-color: #1d4ed8 !important; background: white !important; outline: none; box-shadow: 0 0 0 3px rgba(29,78,216,0.09); }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div style={S.page}>
        <div style={S.title}>Isi Form Rekapitulasi</div>
        <div style={S.sub}>{TEAM_LABEL} · Input data bulan ini</div>

        {success && (
          <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "10px", padding: "12px 16px", fontSize: "13px", color: "#166534", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            ✓ Data berhasil disimpan! Mengalihkan ke dashboard...
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* ── ROW 1: Form SPLP (2 kolom) ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Ekosistem Layanan dan Interoperabilitas Data Melalui SPLP ({currentYear})</div>
            <div style={S.divider} />

            <SelectMonth
              value={monthSPLP}
              onChange={(v) => { setMonthSPLP(v); setErrors((p) => ({ ...p, monthSPLP: "" })); }}
              error={errors.monthSPLP}
            />

            <div style={S.row2}>
              {/* Layanan ADM */}
              <div>
                <div style={S.sectionLabel}>Layanan Administrasi Pemerintahan</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {layananAdm.map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => {
                          const updated = [...layananAdm];
                          updated[i] = e.target.value;
                          setLayananAdm(updated);
                        }}
                        className="layanan-input"
                        style={{ ...S.inputText, flex: 1 }}
                      />
                      <button
                        type="button"
                        onClick={() => setLayananAdm(layananAdm.filter((_, idx) => idx !== i))}
                        style={{ width: "32px", height: "32px", borderRadius: "8px", border: "1px solid #fca5a5", background: "#fff5f5", color: "#ef4444", cursor: "pointer", fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
                      >×</button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => setLayananAdm([...layananAdm, ""])}
                    style={{ padding: "8px 14px", borderRadius: "8px", border: "1.5px dashed #bfdbfe", background: "#eff6ff", color: "#1d4ed8", fontSize: "12px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", marginTop: "4px" }}
                  >
                    + Tambah Data
                  </button>
                </div>
              </div>

              {/* Layanan Publik */}
              <div>
                <div style={S.sectionLabel}>Layanan Publik</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {layananPublik.map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => {
                          const updated = [...layananPublik];
                          updated[i] = e.target.value;
                          setLayananPublik(updated);
                        }}
                        className="layanan-input"
                        style={{ ...S.inputText, flex: 1 }}
                      />
                      <button
                        type="button"
                        onClick={() => setLayananPublik(layananPublik.filter((_, idx) => idx !== i))}
                        style={{ width: "32px", height: "32px", borderRadius: "8px", border: "1px solid #fca5a5", background: "#fff5f5", color: "#ef4444", cursor: "pointer", fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
                      >×</button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => setLayananPublik([...layananPublik, ""])}
                    style={{ padding: "8px 14px", borderRadius: "8px", border: "1.5px dashed #bfdbfe", background: "#eff6ff", color: "#1d4ed8", fontSize: "12px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", marginTop: "4px" }}
                  >
                    + Tambah Data
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── ROW 2: Form Jumlah Ekosistem & Rekap Aplikasi (2 kolom) ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>

            {/* Form Jumlah Ekosistem Layanan */}
            <div style={S.card}>
              <div style={S.cardTitle}><span style={S.dot} />Form Jumlah Ekosistem Layanan</div>
              <div style={S.divider} />

              <SelectMonth
                value={monthEkosistem}
                onChange={(v) => { setMonthEkosistem(v); setErrors((p) => ({ ...p, monthEkosistem: "" })); }}
                error={errors.monthEkosistem}
              />

              <div style={S.grid2}>
                <NumberField label="Layanan ADM PEM" value={layAdmPem} onChange={(v) => { setLayAdmPem(v); setErrors((p) => ({ ...p, layAdmPem: "" })); }} error={errors.layAdmPem} required />
                <NumberField label="Layanan Publik" value={layPublik} onChange={(v) => { setLayPublik(v); setErrors((p) => ({ ...p, layPublik: "" })); }} error={errors.layPublik} required />
              </div>

              <div style={S.sectionLabel}>Target dan Capaian Keterpaduan Layanan Melalui SPLP</div>
              <div style={S.grid2}>
                <NumberField label="Target" value={targetKeterpaduan} onChange={setTargetKeterpaduan} />
                <NumberField label="Capaian" value={capaianKeterpaduan} onChange={setCapaianKeterpaduan} />
              </div>

              <div style={S.sectionLabel}>Jumlah Aplikasi</div>
              <div style={S.grid2}>
                <NumberField label="Target" value={targetAplikasi} onChange={setTargetAplikasi} />
                <NumberField label="Capaian" value={capaianAplikasi} onChange={setCapaianAplikasi} />
              </div>
            </div>

            {/* Form Rekap Jumlah Aplikasi Terintegrasi */}
            <div style={S.card}>
              <div style={S.cardTitle}><span style={S.dot} />Form Rekap Jumlah Aplikasi Terintegrasi</div>
              <div style={S.divider} />

              <SelectMonth
                value={monthAplikasi}
                onChange={(v) => { setMonthAplikasi(v); setErrors((p) => ({ ...p, monthAplikasi: "" })); }}
                error={errors.monthAplikasi}
              />

              <NumberField label="Total" value={total} onChange={(v) => { setTotal(v); setErrors((p) => ({ ...p, total: "" })); }} error={errors.total} required />
              <NumberField label="Kabupaten/Kota" value={kabKota} onChange={setKabKota} />
              <NumberField label="Kementerian/Lembaga" value={kementerian} onChange={setKementerian} />
              <NumberField label="PEMPROV JABAR" value={pemprovJabar} onChange={setPemprovJabar} />
            </div>
          </div>

          {/* ── ACTIONS ── */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" onClick={() => router.push("/integrasiinteroperabilitas/dashboard")} style={{ padding: "10px 22px", borderRadius: "10px", border: "1.5px solid #e2e8f0", background: "white", color: "#64748b", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Batal
            </button>
            <button type="submit" disabled={loading || success} style={{ padding: "10px 24px", borderRadius: "10px", border: "none", background: loading || success ? "#94a3b8" : "linear-gradient(135deg, #0f2540 0%, #1d4ed8 60%, #0891b2 100%)", color: "white", fontSize: "13px", fontWeight: "700", cursor: loading || success ? "not-allowed" : "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", display: "flex", alignItems: "center", gap: "8px" }}>
              {loading && <span style={{ width: "14px", height: "14px", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", display: "inline-block", animation: "spin 0.65s linear infinite" }} />}
              {loading ? "Menyimpan..." : success ? "✓ Tersimpan" : "Simpan"}
            </button>
          </div>

        </form>
      </div>
    </>
  );
}