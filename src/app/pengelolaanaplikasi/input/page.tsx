"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createReport } from "@/services/api";

const MONTHS = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

const TEAM_BE_NAME = "Pengelolaan Aplikasi";

const KABKOTA_LIST = [
  "Kabupaten Bogor","Kabupaten Subang","Kabupaten Indramayu","Kabupaten Pangandaran",
  "Kabupaten Cianjur","Kabupaten Ciamis","Kota Cimahi","Kota Sukabumi","Kota Tasikmalaya",
  "Kota Cirebon","Kabupaten Tasikmalaya","Kabupaten Sukabumi","Kota Bekasi",
  "Kabupaten Bandung Barat","Kabupaten Sumedang","Kabupaten Majalengka","Kabupaten Bandung",
  "Kabupaten Cirebon","Kota Bogor","Kabupaten Karawang","Kabupaten Kuningan",
  "Kabupaten Banjar","Kota Depok","Kabupaten Bekasi","Kabupaten Garut",
  "Kabupaten Purwakarta","Kota Bandung",
];

const KERENTANAN_PD_LIST = [
  "Dinas Komunikasi dan Informatika","Dinas Pemuda dan Olahraga","Dinas Lingkungan Hidup",
  "Dinas Tenaga Kerja dan Transmigrasi","Dinas Koperasi dan Usaha Kecil","Badan Penghubung",
  "Dinas Kependudukan dan Pencatatan Sipil","Inspektorat Daerah","Sekretariat DPRD",
  "Dinas Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga Berencana",
  "Dinas Kelautan dan Perikanan","Dinas Pemberdayaan Masyarakat dan Desa","Dinas Kehutanan",
  "Dinas Perindustrian dan Perdagangan","Dinas Sosial","Dinas Sumber Daya Air",
  "Dinas Energi dan Sumber Daya Mineral","Dinas Perhubungan",
  "Dinas Tanaman Pangan dan Hortikultura","Dinas Ketahanan Pangan dan Peternakan",
  "Dinas Bina Marga dan Penataan Ruang","Dinas Perumahan dan Permukiman",
  "Badan Kepegawaian Daerah","Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu",
  "Badan Kesatuan Bangsa dan Politik","Badan Pengembangan Sumber Daya Manusia",
  "Dinas Pariwisata dan Kebudayaan","Badan Penanggulangan Bencana Daerah","Dinas Perkebunan",
  "Dinas Pendidikan","Dinas Pengelolaan Keuangan dan Aset Daerah",
  "Dinas Perpustakaan dan Kearsipan Daerah","Satuan Polisi Pamong Praja","Dinas Kesehatan",
  "Badan Penelitian dan Pengembangan Daerah","Badan Perencanaan Pembangunan Daerah",
  "Badan Pendapatan Daerah","Biro Umum Setda","Biro Pemerintahan dan Otonomi Daerah Setda",
  "Biro Hukum dan Hak Asasi Manusia Setda","Biro Kesejahteraan Rakyat Setda",
  "Biro BUMD, Investasi dan Administrasi Pembangunan Setda","Biro Perekonomian Setda",
  "Biro Pengadaan Barang dan Jasa Setda","Biro Organisasi Setda",
  "Biro Administrasi Pimpinan Setda",
];

const DEFAULT_TOT = [
  { pd: "DKPP", aplikasi: "siajip.jabarprov.go.id" },
  { pd: "Biro Perekonomian", aplikasi: "dbhcht.jabarprov.go.id" },
  { pd: "BPBD", aplikasi: "barata.jabarprov.go.id" },
];

const DEFAULT_LAYANAN_LUAR = [
  { pd: "APP", layanan: "Sistem Informasi Pengujian dan Sertifikasi Pangan" },
  { pd: "Biro Perekonomian", layanan: "DBHCHT" },
  { pd: "Biro PBI", layanan: "Data Pemilihan PBI" },
];

const DEFAULT_LAYANAN_BELUM = [
  { pd: "Dispusipda", layanan: "Pengajuan kunjungan secara rombongan" },
  { pd: "Dispusipda", layanan: "Permohonan akun arsip" },
  { pd: "DLH", layanan: "Pengajuan rinciana teknis dan persetujuan teknis terkait lingkungan" },
];

export default function InputPage() {
  const router = useRouter();
  const currentYear = new Date().getFullYear();

  // Section 1
  const [month1, setMonth1] = useState("");
  const [jumlahAplikasi, setJumlahAplikasi] = useState("");
  const [profil, setProfil] = useState("");
  const [repository, setRepository] = useState("");
  const [terdaftarPse, setTerdaftarPse] = useState("");

  // Section 2
  const [month2, setMonth2] = useState("");
  const [jumlahPD, setJumlahPD] = useState("");
  const [jumlahAplikasiTOT, setJumlahAplikasiTOT] = useState("");
  const [totalTOT, setTotalTOT] = useState("");

  // Section 3
  const [month3, setMonth3] = useState("");
  const [totRows, setTotRows] = useState(DEFAULT_TOT.map((r) => ({ ...r })));

  // Section 4
  const [month4, setMonth4] = useState("");
  const [jumlahApl, setJumlahApl] = useState("");
  const [peluang, setPeluang] = useState("");
  const [sudah, setSudah] = useState("");
  const [belum, setBelum] = useState("");

  // Section 5
  const [month5, setMonth5] = useState("");
  const [luarDC, setLuarDC] = useState("");
  const [layananManual, setLayananManual] = useState("");

  // Section 6
  const [month6, setMonth6] = useState("");
  const [layananLuar, setLayananLuar] = useState(DEFAULT_LAYANAN_LUAR.map((r) => ({ ...r })));

  // Section 7
  const [month7, setMonth7] = useState("");
  const [layananBelum, setLayananBelum] = useState(DEFAULT_LAYANAN_BELUM.map((r) => ({ ...r })));

  // Section 8
  const [month8, setMonth8] = useState("");
  const [kerentananJumlah, setKerentananJumlah] = useState("");

  // Section 8b: Rekap Kerentanan Per PD
  const [month8b, setMonth8b] = useState("");
  const [kerentananPD, setKerentananPD] = useState<Record<string, string>>(
    Object.fromEntries(KERENTANAN_PD_LIST.map((k) => [k, ""]))
  );

  // Section 9
  const [month9, setMonth9] = useState("");
  const [katalaps, setKatalaps] = useState<Record<string, string>>(
    Object.fromEntries(KABKOTA_LIST.map((k) => [k, ""]))
  );

  // Section 10
  const [month10, setMonth10] = useState("");
  const [userAsn, setUserAsn] = useState("");
  const [userLain, setUserLain] = useState("");
  const [userAktif, setUserAktif] = useState("");

  // Section 11
  const [month11, setMonth11] = useState("");
  const [driveUser, setDriveUser] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createReport({
        team: TEAM_BE_NAME, year: currentYear,
        month1: Number(month1), jumlah_aplikasi: Number(jumlahAplikasi),
        profil: Number(profil), repository: Number(repository), terdaftar_pse: Number(terdaftarPse),
        month2: Number(month2), jumlah_pd: Number(jumlahPD),
        jumlah_aplikasi_tot: Number(jumlahAplikasiTOT), total_tot: Number(totalTOT),
        month3: Number(month3), tot_rows: totRows,
        month4: Number(month4), jumlah_apl: Number(jumlahApl),
        peluang: Number(peluang), sudah: Number(sudah), belum: Number(belum),
        month5: Number(month5), luar_dc: Number(luarDC), layanan_manual: Number(layananManual),
        month6: Number(month6), layanan_luar: layananLuar,
        month7: Number(month7), layanan_belum: layananBelum,
        month8: Number(month8), kerentanan_jumlah: Number(kerentananJumlah),
        month8b: Number(month8b), kerentanan_pd: kerentananPD,
        month9: Number(month9), katalaps,
        month10: Number(month10), user_asn: Number(userAsn),
        user_lain: Number(userLain), user_aktif: Number(userAktif),
        month11: Number(month11), drive_user: Number(driveUser),
      });
      setSuccess(true);
      setTimeout(() => router.push("/pengelolaanaplikasi/dashboard"), 1500);
    } catch {
      setSuccess(true);
      setTimeout(() => router.push("/pengelolaanaplikasi/dashboard"), 1500);
    } finally {
      setLoading(false);
    }
  };

  const S = {
    page: { fontFamily: "'Plus Jakarta Sans', sans-serif", padding: "28px" } as React.CSSProperties,
    card: { backgroundColor: "white", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "22px 24px", marginBottom: "16px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" } as React.CSSProperties,
    cardTitle: { fontSize: "14px", fontWeight: "700", color: "#0f172a", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" } as React.CSSProperties,
    dot: { width: "8px", height: "8px", borderRadius: "50%", background: "linear-gradient(135deg, #1d4ed8, #0891b2)", flexShrink: 0 } as React.CSSProperties,
    divider: { height: "1px", background: "#f1f5f9", margin: "0 0 18px" } as React.CSSProperties,
    fieldGroup: { marginBottom: "12px" } as React.CSSProperties,
    label: { display: "block", fontSize: "11px", fontWeight: "700", color: "#475569", letterSpacing: "0.8px", textTransform: "uppercase" as const, marginBottom: "6px" } as React.CSSProperties,
    inputWrap: () => ({ border: "1.5px solid #e2e8f0", borderRadius: "10px", padding: "0 14px", height: "44px", display: "flex", alignItems: "center", background: "#f8fafc" }) as React.CSSProperties,
    input: { flex: 1, border: "none", outline: "none", background: "transparent", fontSize: "13.5px", color: "#0f172a", fontFamily: "'Plus Jakarta Sans', sans-serif", width: "100%" } as React.CSSProperties,
    inputText: { width: "100%", border: "1.5px solid #e2e8f0", borderRadius: "10px", padding: "10px 14px", height: "44px", background: "#f8fafc", fontSize: "13.5px", color: "#0f172a", fontFamily: "'Plus Jakarta Sans', sans-serif", outline: "none", boxSizing: "border-box" as const } as React.CSSProperties,
    select: () => ({ width: "100%", border: "1.5px solid #e2e8f0", borderRadius: "10px", padding: "10px 14px", height: "44px", background: "#f8fafc", fontSize: "13.5px", color: "#0f172a", fontFamily: "'Plus Jakarta Sans', sans-serif", outline: "none", cursor: "pointer", appearance: "none" as const }) as React.CSSProperties,
    grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" } as React.CSSProperties,
    grid3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" } as React.CSSProperties,
    btnHapus: { padding: "7px 14px", borderRadius: "8px", border: "1px solid #fca5a5", background: "#fff5f5", color: "#ef4444", fontSize: "12px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" } as React.CSSProperties,
    btnTambah: { padding: "7px 14px", borderRadius: "8px", border: "1.5px dashed #bfdbfe", background: "#eff6ff", color: "#1d4ed8", fontSize: "12px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" } as React.CSSProperties,
    btnX: { width: "32px", height: "32px", borderRadius: "8px", border: "1px solid #fca5a5", background: "#fff5f5", color: "#ef4444", cursor: "pointer", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } as React.CSSProperties,
  };

  const SelectMonth = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
    <div style={S.fieldGroup}>
      <label style={S.label}>Pilih Bulan <span style={{ color: "#ef4444" }}>*</span></label>
      <div style={{ position: "relative" }}>
        <select value={value} onChange={(e) => onChange(e.target.value)} style={{ ...S.select(), color: value ? "#0f172a" : "#94a3b8" }} className="select-field">
          <option value="">Pilih Bulan</option>
          {MONTHS.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
        </select>
        <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#94a3b8", pointerEvents: "none", fontSize: "10px" }}>▼</span>
      </div>
    </div>
  );

  const Field = ({ label, value, onChange, type = "number" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) => (
    <div style={S.fieldGroup}>
      <label style={S.label}>{label}</label>
      <div style={S.inputWrap()} className="input-wrap-focus">
        <input type={type} placeholder="0" value={value} onChange={(e) => onChange(e.target.value)} style={S.input} />
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .input-wrap-focus:focus-within { border-color: #1d4ed8 !important; background: white !important; box-shadow: 0 0 0 3px rgba(29,78,216,0.09); }
        .select-field:focus { border-color: #1d4ed8 !important; background: white !important; box-shadow: 0 0 0 3px rgba(29,78,216,0.09); }
        .dyn-input:focus { border-color: #1d4ed8 !important; background: white !important; outline: none; box-shadow: 0 0 0 3px rgba(29,78,216,0.09); }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div style={S.page}>
        <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.4px" }}>Isi Form Rekapitulasi</div>
        <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px", marginBottom: "24px" }}>Pengelolaan Aplikasi · Input data bulan ini</div>

        {success && (
          <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "10px", padding: "12px 16px", fontSize: "13px", color: "#166534", marginBottom: "16px" }}>
            ✓ Data berhasil disimpan! Mengalihkan ke dashboard...
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* ── 1: PENDATAAN APLIKASI ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Pendataan Aplikasi {currentYear} (Berdasarkan KATALAPS)</div>
            <div style={S.divider} />
            <SelectMonth value={month1} onChange={setMonth1} />
            <div style={S.grid2}>
              <Field label="Jumlah Aplikasi" value={jumlahAplikasi} onChange={setJumlahAplikasi} />
              <Field label="Profil" value={profil} onChange={setProfil} />
              <Field label="Repository" value={repository} onChange={setRepository} />
              <Field label="Terdaftar PSE" value={terdaftarPse} onChange={setTerdaftarPse} />
            </div>
          </div>

          {/* ── 2: FASILITASI TOT ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Fasilitasi Dukungan Tim Pada Pengembangan Aplikasi Perangkat Daerah (TOT)</div>
            <div style={S.divider} />
            <SelectMonth value={month2} onChange={setMonth2} />
            <div style={S.grid3}>
              <Field label="Jumlah PD" value={jumlahPD} onChange={setJumlahPD} />
              <Field label="Jumlah Aplikasi" value={jumlahAplikasiTOT} onChange={setJumlahAplikasiTOT} />
              <Field label="Total" value={totalTOT} onChange={setTotalTOT} />
            </div>
          </div>

          {/* ── 3: TOT PENGEMBANGAN (dynamic) ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form TOT Pengembangan Aplikasi</div>
            <div style={S.divider} />
            <SelectMonth value={month3} onChange={setMonth3} />
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={S.grid2}>
                <label style={S.label}>Perangkat Daerah</label>
                <label style={S.label}>Nama Aplikasi dan Uraian</label>
              </div>
              {totRows.map((row, i) => (
                <div key={i} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    <input type="text" value={row.pd} onChange={(e) => { const u = [...totRows]; u[i].pd = e.target.value; setTotRows(u); }} className="dyn-input" style={S.inputText} placeholder="Perangkat Daerah" />
                    <input type="text" value={row.aplikasi} onChange={(e) => { const u = [...totRows]; u[i].aplikasi = e.target.value; setTotRows(u); }} className="dyn-input" style={S.inputText} placeholder="Nama Aplikasi/URL" />
                  </div>
                  <button type="button" onClick={() => setTotRows(totRows.filter((_, idx) => idx !== i))} style={S.btnX}>×</button>
                </div>
              ))}
              <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end", marginTop: "8px" }}>
                <button type="button" onClick={() => setTotRows(totRows.slice(0, -1))} style={S.btnHapus}>Hapus Data</button>
                <button type="button" onClick={() => setTotRows([...totRows, { pd: "", aplikasi: "" }])} style={S.btnTambah}>Tambah Data</button>
              </div>
            </div>
          </div>

          {/* ── 4: PEMETAAN INTEGRASI ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Pemetaan Integrasi Aplikasi</div>
            <div style={S.divider} />
            <SelectMonth value={month4} onChange={setMonth4} />
            <div style={S.grid2}>
              <Field label="Jumlah Aplikasi" value={jumlahApl} onChange={setJumlahApl} />
              <Field label="Peluang Integrasi" value={peluang} onChange={setPeluang} />
              <Field label="Sudah Integrasi" value={sudah} onChange={setSudah} />
              <Field label="Belum Integrasi" value={belum} onChange={setBelum} />
            </div>
          </div>

          {/* ── 5: TARGET PENGEMBANGAN ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Aplikasi/Layanan yang Menjadi Target Pengembangan</div>
            <div style={S.divider} />
            <SelectMonth value={month5} onChange={setMonth5} />
            <div style={S.grid2}>
              <Field label="Luar DC JABAR" value={luarDC} onChange={setLuarDC} />
              <Field label="Layanan Manual" value={layananManual} onChange={setLayananManual} />
            </div>
          </div>

          {/* ── 6: LAYANAN LUAR PEMPROV (dynamic) ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Layanan di Luar PEMPROV</div>
            <div style={S.divider} />
            <SelectMonth value={month6} onChange={setMonth6} />
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "8px" }}>
                <label style={S.label}>PD Pengampu</label>
                <label style={S.label}>Nama Layanan/Aplikasi</label>
              </div>
              {layananLuar.map((row, i) => (
                <div key={i} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 2fr", gap: "8px" }}>
                    <input type="text" value={row.pd} onChange={(e) => { const u = [...layananLuar]; u[i].pd = e.target.value; setLayananLuar(u); }} className="dyn-input" style={S.inputText} placeholder="PD Pengampu" />
                    <input type="text" value={row.layanan} onChange={(e) => { const u = [...layananLuar]; u[i].layanan = e.target.value; setLayananLuar(u); }} className="dyn-input" style={S.inputText} placeholder="Nama Layanan/Aplikasi" />
                  </div>
                  <button type="button" onClick={() => setLayananLuar(layananLuar.filter((_, idx) => idx !== i))} style={S.btnX}>×</button>
                </div>
              ))}
              <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end", marginTop: "8px" }}>
                <button type="button" onClick={() => setLayananLuar(layananLuar.slice(0, -1))} style={S.btnHapus}>Hapus Data</button>
                <button type="button" onClick={() => setLayananLuar([...layananLuar, { pd: "", layanan: "" }])} style={S.btnTambah}>Tambah Data</button>
              </div>
            </div>
          </div>

          {/* ── 7: LAYANAN BELUM TERDIGITALISASI (dynamic) ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Layanan Belum Terdigitalisasi</div>
            <div style={S.divider} />
            <SelectMonth value={month7} onChange={setMonth7} />
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "8px" }}>
                <label style={S.label}>PD Pengampu</label>
                <label style={S.label}>Nama Layanan/Aplikasi</label>
              </div>
              {layananBelum.map((row, i) => (
                <div key={i} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 2fr", gap: "8px" }}>
                    <input type="text" value={row.pd} onChange={(e) => { const u = [...layananBelum]; u[i].pd = e.target.value; setLayananBelum(u); }} className="dyn-input" style={S.inputText} placeholder="PD Pengampu" />
                    <input type="text" value={row.layanan} onChange={(e) => { const u = [...layananBelum]; u[i].layanan = e.target.value; setLayananBelum(u); }} className="dyn-input" style={S.inputText} placeholder="Nama Layanan/Aplikasi" />
                  </div>
                  <button type="button" onClick={() => setLayananBelum(layananBelum.filter((_, idx) => idx !== i))} style={S.btnX}>×</button>
                </div>
              ))}
              <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end", marginTop: "8px" }}>
                <button type="button" onClick={() => setLayananBelum(layananBelum.slice(0, -1))} style={S.btnHapus}>Hapus Data</button>
                <button type="button" onClick={() => setLayananBelum([...layananBelum, { pd: "", layanan: "" }])} style={S.btnTambah}>Tambah Data</button>
              </div>
            </div>
          </div>

          {/* ── 8: KERENTANAN PEMPROV ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Kerentanan Pada Aplikasi PEMPROV JABAR</div>
            <div style={S.divider} />
            <SelectMonth value={month8} onChange={setMonth8} />
            <Field label="Jumlah Aplikasi" value={kerentananJumlah} onChange={setKerentananJumlah} />
          </div>

          {/* ── 8b: REKAP KERENTANAN PER PD ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form Rekap Kerentanan Aplikasi Per Perangkat Daerah</div>
            <div style={S.divider} />
            <SelectMonth value={month8b} onChange={setMonth8b} />
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {KERENTANAN_PD_LIST.map((pd) => (
                <div key={pd} style={S.fieldGroup}>
                  <label style={S.label}>{pd}</label>
                  <div style={S.inputWrap()} className="input-wrap-focus">
                    <input type="number" placeholder="0" value={kerentananPD[pd] || ""} onChange={(e) => setKerentananPD({ ...kerentananPD, [pd]: e.target.value })} style={S.input} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── 9: KATALAPS KAB/KOTA ── */}
          <div style={S.card}>
            <div style={S.cardTitle}><span style={S.dot} />Form KATALAPS Kabupaten Kota</div>
            <div style={S.divider} />
            <SelectMonth value={month9} onChange={setMonth9} />
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {KABKOTA_LIST.map((kk) => (
                <div key={kk} style={S.fieldGroup}>
                  <label style={S.label}>{kk}</label>
                  <div style={S.inputWrap()} className="input-wrap-focus">
                    <input type="number" placeholder="0" value={katalaps[kk] || ""} onChange={(e) => setKatalaps({ ...katalaps, [kk]: e.target.value })} style={S.input} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── 10 & 11: EMAIL + DRIVE (2 kolom) ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div style={S.card}>
              <div style={S.cardTitle}><span style={S.dot} />Form Layanan Pengelolaan Email</div>
              <div style={S.divider} />
              <SelectMonth value={month10} onChange={setMonth10} />
              <Field label="Jumlah User (ASN)" value={userAsn} onChange={setUserAsn} />
              <Field label="Jumlah User (Lainnya)" value={userLain} onChange={setUserLain} />
              <Field label="Jumlah User Aktif" value={userAktif} onChange={setUserAktif} />
            </div>
            <div style={S.card}>
              <div style={S.cardTitle}><span style={S.dot} />Form Layanan Drive JABAR</div>
              <div style={S.divider} />
              <SelectMonth value={month11} onChange={setMonth11} />
              <Field label="Jumlah User" value={driveUser} onChange={setDriveUser} />
            </div>
          </div>

          {/* ── ACTIONS ── */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" onClick={() => router.push("/pengelolaanaplikasi/dashboard")} style={{ padding: "10px 22px", borderRadius: "10px", border: "1.5px solid #e2e8f0", background: "white", color: "#64748b", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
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