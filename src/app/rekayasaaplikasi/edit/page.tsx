"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const MONTHS = [
  "Januari","Februari","Maret","April","Mei","Juni",
  "Juli","Agustus","September","Oktober","November","Desember"
];

export default function EditPage() {
  const router = useRouter();
  const team = "rekayasaaplikasi";
  const teamLabel = "Rekayasa Aplikasi";

  const [month1, setMonth1] = useState("");
  const [month2, setMonth2] = useState("");
  const [month3, setMonth3] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    jumlah_aplikasi: "",
    perangkat_daerah: "",
    kabupaten: "",
    pemda: "",
    kementerian: "",
    jumlah_apl: "",
    target: "",
    realisasi: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!month1) e.month1 = "Bulan wajib dipilih";
    if (!month2) e.month2 = "Bulan wajib dipilih";
    if (!month3) e.month3 = "Bulan wajib dipilih";
    if (!form.jumlah_aplikasi) e.jumlah_aplikasi = "Wajib diisi";
    if (!form.jumlah_apl) e.jumlah_apl = "Wajib diisi";
    if (!form.target) e.target = "Wajib diisi";
    if (!form.realisasi) e.realisasi = "Wajib diisi";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      setSuccess(true);
      setTimeout(() => router.push(`/${team}/dashboard`), 1500);
    } catch {
      alert("Gagal menyimpan data.");
    } finally {
      setLoading(false);
    }
  };

  const S = {
    page: { fontFamily: "'Plus Jakarta Sans', sans-serif", padding: "28px" } as React.CSSProperties,
    title: { fontSize: "20px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.4px" } as React.CSSProperties,
    sub: { fontSize: "13px", color: "#94a3b8", marginTop: "4px", marginBottom: "24px" } as React.CSSProperties,
    row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px", alignItems: "stretch" } as React.CSSProperties,
    card: { backgroundColor: "white", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "22px 24px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", display: "flex", flexDirection: "column" as const } as React.CSSProperties,
    cardTitle: { fontSize: "14px", fontWeight: "700", color: "#0f172a", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" } as React.CSSProperties,
    dot: { width: "8px", height: "8px", borderRadius: "50%", background: "linear-gradient(135deg, #1d4ed8, #0891b2)", flexShrink: 0, marginTop: "2px" } as React.CSSProperties,
    divider: { height: "1px", background: "#f1f5f9", margin: "0 0 18px" } as React.CSSProperties,
    fieldGroup: { marginBottom: "14px" } as React.CSSProperties,
    grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" } as React.CSSProperties,
    grid3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" } as React.CSSProperties,
    label: { display: "block", fontSize: "11px", fontWeight: "700", color: "#475569", letterSpacing: "0.8px", textTransform: "uppercase" as const, marginBottom: "6px" } as React.CSSProperties,
    inputWrap: (hasError: boolean) => ({ border: `1.5px solid ${hasError ? "#fca5a5" : "#e2e8f0"}`, borderRadius: "10px", padding: "0 14px", height: "44px", display: "flex", alignItems: "center", background: hasError ? "#fff5f5" : "#f8fafc" }) as React.CSSProperties,
    input: { flex: 1, border: "none", outline: "none", background: "transparent", fontSize: "13.5px", color: "#0f172a", fontFamily: "'Plus Jakarta Sans', sans-serif", width: "100%" } as React.CSSProperties,
    select: (hasError: boolean) => ({ width: "100%", border: `1.5px solid ${hasError ? "#fca5a5" : "#e2e8f0"}`, borderRadius: "10px", padding: "10px 14px", height: "44px", background: hasError ? "#fff5f5" : "#f8fafc", fontSize: "13.5px", color: "#0f172a", fontFamily: "'Plus Jakarta Sans', sans-serif", outline: "none", cursor: "pointer", appearance: "none" as const }) as React.CSSProperties,
    errorText: { fontSize: "11px", color: "#ef4444", marginTop: "4px" } as React.CSSProperties,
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

  const InputField = ({ fieldKey, label, required }: { fieldKey: string; label: string; required?: boolean }) => (
    <div style={S.fieldGroup}>
      <label style={S.label}>{label} {required && <span style={{ color: "#ef4444" }}>*</span>}</label>
      <div style={S.inputWrap(!!errors[fieldKey])} className="input-wrap-focus">
        <input type="number" placeholder="0" value={(form as any)[fieldKey]} onChange={(e) => handleChange(fieldKey, e.target.value)} style={S.input} />
      </div>
      {errors[fieldKey] && <div style={S.errorText}>{errors[fieldKey]}</div>}
    </div>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .input-wrap-focus:focus-within { border-color: #1d4ed8 !important; background: white !important; box-shadow: 0 0 0 3px rgba(29,78,216,0.09); }
        .select-field:focus { border-color: #1d4ed8 !important; background: white !important; box-shadow: 0 0 0 3px rgba(29,78,216,0.09); }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div style={S.page}>
        <div style={S.title}>Edit Data · {teamLabel}</div>
        <div style={S.sub}>Perbarui data rekapitulasi tim</div>

        {success && (
          <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "10px", padding: "12px 16px", fontSize: "13px", color: "#166534", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            ✓ Data berhasil disimpan! Mengalihkan ke dashboard...
          </div>
        )}

        {/* ── ROW 1: Section 1 & 2 berdampingan, sama tinggi ── */}
        <div style={S.row2}>

          {/* Card kiri */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Edit Rekapitulasi Replikasi Aplikasi</div>
            <div style={S.divider} />
            <SelectMonth value={month1} onChange={(v) => { setMonth1(v); setErrors((p) => ({ ...p, month1: "" })); }} error={errors.month1} />
            <InputField fieldKey="jumlah_aplikasi" label="Jumlah Aplikasi" required />

            {/* Catatan pengisian */}
            <div style={{ flex: 1, marginTop: "8px", background: "#f8fafc", borderRadius: "10px", border: "1px solid #e2e8f0", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "10px", minHeight: "100px" }}>
              <div style={{ fontSize: "11px", fontWeight: "700", color: "#475569", letterSpacing: "0.8px", textTransform: "uppercase" as const }}>Catatan Pengisian</div>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "8px" }}>
                {[
                  "Pastikan bulan yang dipilih sesuai data yang ingin diperbarui.",
                  "Jumlah aplikasi merujuk pada total aplikasi yang direplikasi.",
                  "Perubahan akan langsung tercermin pada grafik dashboard.",
                ].map((tip, i) => (
                  <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#e0f2fe", color: "#0369a1", fontSize: "10px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>{i + 1}</span>
                    <span style={{ fontSize: "12.5px", color: "#64748b", lineHeight: "1.6" }}>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card kanan */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Edit Rekapitulasi Per KD/KABKO/Lembaga</div>
            <div style={S.divider} />
            <SelectMonth value={month2} onChange={(v) => { setMonth2(v); setErrors((p) => ({ ...p, month2: "" })); }} error={errors.month2} />
            <div style={S.grid2}>
              <InputField fieldKey="perangkat_daerah" label="Perangkat Daerah" />
              <InputField fieldKey="kabupaten" label="Kabupaten/Kota" />
              <InputField fieldKey="pemda" label="PEMDA Lainnya" />
              <InputField fieldKey="kementerian" label="Kementerian/Lembaga" />
            </div>
          </div>
        </div>

        {/* ── ROW 2: Section 3 full width ── */}
        <div style={{ marginBottom: "16px" }}>
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Edit Progress Pendampingan Aplikasi</div>
            <div style={S.divider} />
            <div style={{ maxWidth: "400px", marginBottom: "14px" }}>
              <SelectMonth value={month3} onChange={(v) => { setMonth3(v); setErrors((p) => ({ ...p, month3: "" })); }} error={errors.month3} />
            </div>
            <div style={S.grid3}>
              <InputField fieldKey="jumlah_apl" label="Jumlah APL" required />
              <InputField fieldKey="target" label="Target" required />
              <InputField fieldKey="realisasi" label="Realisasi" required />
            </div>
          </div>
        </div>

        {/* ── ACTIONS ── */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button onClick={() => router.push(`/${team}/dashboard`)} style={{ padding: "10px 22px", borderRadius: "10px", border: "1.5px solid #e2e8f0", background: "white", color: "#64748b", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Batal
          </button>
          <button onClick={handleSubmit} disabled={loading || success} style={{ padding: "10px 24px", borderRadius: "10px", border: "none", background: loading || success ? "#94a3b8" : "linear-gradient(135deg, #0f2540 0%, #1d4ed8 60%, #0891b2 100%)", color: "white", fontSize: "13px", fontWeight: "700", cursor: loading || success ? "not-allowed" : "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", display: "flex", alignItems: "center", gap: "8px" }}>
            {loading && <span style={{ width: "14px", height: "14px", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", display: "inline-block", animation: "spin 0.65s linear infinite" }} />}
            {loading ? "Menyimpan..." : success ? "✓ Tersimpan" : "Simpan Perubahan"}
          </button>
        </div>
      </div>
    </>
  );
}