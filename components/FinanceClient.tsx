"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  PlusCircle,
  Trash2,
  Tag,
  Loader2,
  Plus,
} from "lucide-react";
import Pagination from "@/components/Pagination";
import { addTransaction, deleteTransaction, getTransactions } from "@/lib/data/workspace-data";
import type { TransactionRecord } from "@/lib/data/types";
import DirectionalReveal from "@/components/motion/DirectionalReveal";
import AnimatedCounter from "@/components/motion/AnimatedCounter";
import ExpandableDataTable from "@/components/ExpandableDataTable";
import SideDrawer from "@/components/SideDrawer";
import AdaptiveFilterPanel from "@/components/AdaptiveFilterPanel";

const PAGE_SIZE = 5;

export type { TransactionRecord } from "@/lib/data/types";

interface FinanceClientProps {
  initialRecords: TransactionRecord[];
  isDemo?: boolean;
}

export default function FinanceClient({ initialRecords, isDemo = false }: FinanceClientProps) {
  const router = useRouter();
  const [records, setRecords] = useState<TransactionRecord[]>(initialRecords);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State Modal Pop-up
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Form State
  const [type, setType] = useState<"income" | "expense">("income");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Penjualan");
  const [description, setDescription] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");
  const [filterMinAmount, setFilterMinAmount] = useState("");
  const [filterMaxAmount, setFilterMaxAmount] = useState("");
  const [draftType, setDraftType] = useState("");
  const [draftFrom, setDraftFrom] = useState("");
  const [draftTo, setDraftTo] = useState("");
  const [draftMinAmount, setDraftMinAmount] = useState("");
  const [draftMaxAmount, setDraftMaxAmount] = useState("");

  // Refresh data dari server menggunakan router.refresh()
  const refreshData = async () => {
    router.refresh();
    const data = await getTransactions(isDemo ? "demo" : "user");
    setRecords(data);
    setCurrentPage((page) => Math.min(page, Math.max(1, Math.ceil(data.length / PAGE_SIZE))));
  };

  // Submit Transaksi Baru
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDemo) return;
    if (!amount || Number(amount) <= 0)
      return alert("Masukkan nominal uang yang valid!");

    setIsSubmitting(true);
    try {
      await addTransaction("user", {
        type,
        amount: Number(amount),
        category,
        description,
      });
    } catch (error) {
      alert("Gagal menyimpan transaksi: " + (error instanceof Error ? error.message : String(error)));
      setIsSubmitting(false);
      return;
    }
    setIsSubmitting(false);
    setAmount("");
    setDescription("");
    setIsDrawerOpen(false);
    setCurrentPage(1);
    refreshData();
  };

  // Hapus Transaksi
  const handleDelete = async (id: string) => {
    if (isDemo) return;
    if (!confirm("Yakin ingin menghapus catatan transaksi ini?")) return;
    try {
      await deleteTransaction("user", id);
      refreshData();
    } catch (error) {
      alert("Gagal menghapus transaksi: " + (error instanceof Error ? error.message : String(error)));
    }
  };

  // Kalkulasi Ringkasan
  const filteredRecords = records.filter((record) => {
    const date = new Date(record.created_at).toISOString().slice(0, 10);
    return (!filterType || record.type === filterType) &&
      (!filterFrom || date >= filterFrom) && (!filterTo || date <= filterTo) &&
      (!filterMinAmount || record.amount >= Number(filterMinAmount)) &&
      (!filterMaxAmount || record.amount <= Number(filterMaxAmount));
  });
  const totalIncome = filteredRecords
    .filter((r) => r.type === "income")
    .reduce((sum, r) => sum + r.amount, 0);

  const totalExpense = filteredRecords
    .filter((r) => r.type === "expense")
    .reduce((sum, r) => sum + r.amount, 0);

  const netBalance = totalIncome - totalExpense;
  const pageRecords = filteredRecords.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="text-neutral-100">
      <div className="side-drawer-workspace">
      <div className="side-drawer-table min-h-screen mx-auto space-y-8 p-8">
        {/* HEADER */}
        <DirectionalReveal className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-6" direction="left">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-emerald-400 sm:text-3xl">
              Pencatatan Keuangan & Arus Kas
            </h1>
            <p className="text-neutral-400 text-sm mt-1">
              Catat seluruh pemasukan penjualan dan pengeluaran operasional UMKM.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
          <AdaptiveFilterPanel
            title="Filter Transaksi"
            activeCount={[filterType, filterFrom, filterTo, filterMinAmount, filterMaxAmount].filter(Boolean).length}
            onApply={() => { setFilterType(draftType); setFilterFrom(draftFrom); setFilterTo(draftTo); setFilterMinAmount(draftMinAmount); setFilterMaxAmount(draftMaxAmount); setCurrentPage(1); }}
            onReset={() => { setDraftType(""); setDraftFrom(""); setDraftTo(""); setDraftMinAmount(""); setDraftMaxAmount(""); setFilterType(""); setFilterFrom(""); setFilterTo(""); setFilterMinAmount(""); setFilterMaxAmount(""); setCurrentPage(1); }}
          >
            <div className="adaptive-filter-fields">
              <fieldset><legend>Jenis transaksi</legend><label className="adaptive-filter-choice"><input type="radio" name="transaction-type-filter" checked={draftType === ""} onChange={() => setDraftType("")} /> Semua</label><label className="adaptive-filter-choice"><input type="radio" name="transaction-type-filter" checked={draftType === "income"} onChange={() => setDraftType("income")} /> Pemasukan</label><label className="adaptive-filter-choice"><input type="radio" name="transaction-type-filter" checked={draftType === "expense"} onChange={() => setDraftType("expense")} /> Pengeluaran</label></fieldset>
              <fieldset><legend>Rentang tanggal</legend><div className="adaptive-filter-range"><input aria-label="Tanggal mulai" type="date" value={draftFrom} onChange={(event) => setDraftFrom(event.target.value)} /><input aria-label="Tanggal akhir" type="date" value={draftTo} onChange={(event) => setDraftTo(event.target.value)} /></div></fieldset>
              <fieldset><legend>Rentang nominal (Rp)</legend><div className="adaptive-filter-range"><input aria-label="Nominal minimum" type="number" min="0" placeholder="Minimum" value={draftMinAmount} onChange={(event) => setDraftMinAmount(event.target.value)} /><input aria-label="Nominal maksimum" type="number" min="0" placeholder="Maksimum" value={draftMaxAmount} onChange={(event) => setDraftMaxAmount(event.target.value)} /></div></fieldset>
            </div>
          </AdaptiveFilterPanel>
          {!isDemo && <button
            onClick={() => setIsDrawerOpen(true)}
            className="w-fit text-center flex items-center gap-2 bg-linear-to-r from-emerald-500 to-teal-500 text-neutral-950 font-bold px-5 py-2.5 rounded-xl text-sm hover:opacity-90 transition-all shadow-lg shadow-emerald-950/40 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Catat Transaksi
          </button>}
          </div>
        </DirectionalReveal>

        {/* RINGKASAN SALDO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <DirectionalReveal className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl flex items-center justify-between" direction="up" delay={0.02}>
            <div>
              <p className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                Total Pemasukan
              </p>
              <h3 className="text-2xl font-bold text-emerald-400 mt-1">
                <AnimatedCounter value={totalIncome} prefix="Rp " />
              </h3>
            </div>
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </DirectionalReveal>

          <DirectionalReveal className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl flex items-center justify-between" direction="down" delay={0.05}>
            <div>
              <p className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                Total Pengeluaran
              </p>
              <h3 className="text-2xl font-bold text-rose-400 mt-1">
                <AnimatedCounter value={totalExpense} prefix="Rp " />
              </h3>
            </div>
            <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl">
              <ArrowDownRight className="w-6 h-6" />
            </div>
          </DirectionalReveal>

          <DirectionalReveal className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl flex items-center justify-between" direction="up" delay={0.08}>
            <div>
              <p className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                Sisa Arus Kas (Neto)
              </p>
              <h3
                className={`text-2xl font-bold mt-1 ${
                  netBalance >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                <AnimatedCounter value={netBalance} prefix="Rp " />
              </h3>
            </div>
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
              <Wallet className="w-6 h-6" />
            </div>
          </DirectionalReveal>
        </div>

        {/* TABEL HISTORI */}
        <DirectionalReveal className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-4" direction="right">
          <h2 className="text-lg font-semibold text-neutral-100 flex items-center gap-2">
            <Tag className="w-5 h-5 text-emerald-400" /> Riwayat Transaksi Kas
          </h2>

          {filteredRecords.length === 0 ? (
            <p className="text-xs text-neutral-500 text-center py-12">
              {records.length === 0 ? "Belum ada riwayat transaksi yang dicatat. Klik tombol Catat Transaksi di atas untuk memulai." : "Tidak ada transaksi yang cocok dengan filter ini."}
            </p>
          ) : (
            <>
              <ExpandableDataTable<TransactionRecord>
                label="Riwayat transaksi kas"
                rows={pageRecords}
                getRowKey={(item) => item.id}
                columns={[
                  { key: "date", label: "Tanggal", summary: true, render: (item) => new Date(item.created_at).toLocaleDateString("id-ID", { day: isDemo ? "2-digit" : "numeric", month: "short", year: "numeric" }) },
                  { key: "type", label: "Jenis", summary: true, render: (item) => <span className={`inline-flex rounded-md px-2 py-1 text-xs font-semibold ${item.type === "income" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>{item.type === "income" ? "Pemasukan" : "Pengeluaran"}</span> },
                  { key: "amount", label: "Nominal", summary: true, render: (item) => <span className={`font-semibold ${item.type === "income" ? "text-emerald-400" : "text-rose-400"}`}>{item.type === "income" ? "+" : "−"} Rp {item.amount.toLocaleString("id-ID")}</span> },
                  { key: "category", label: "Kategori", render: (item) => item.category },
                  { key: "description", label: "Keterangan", render: (item) => item.description || "—" },
                  ...(!isDemo ? [{ key: "actions", label: "Aksi", render: (item: TransactionRecord) => (
                    <div className="flex w-full justify-start"><button type="button" onClick={() => handleDelete(item.id)} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md bg-rose-500/10 p-2 text-rose-400 hover:bg-rose-500 hover:text-white" title="Hapus transaksi" aria-label={`Hapus transaksi ${item.description || item.category}`}><Trash2 className="h-4 w-4" /></button></div>
                  ) }] : []),
                ]}
              />
              <Pagination
                page={currentPage}
                pageSize={PAGE_SIZE}
                totalItems={filteredRecords.length}
                onPageChange={setCurrentPage}
                label="transaksi"
              />
            </>
          )}
        </DirectionalReveal>
        </div>

      {/* DRAWER TRANSAKSI BARU */}
      {isDrawerOpen && (
        <SideDrawer
          title="Catat Transaksi Baru"
          description="Masukkan detail pemasukan atau pengeluaran."
          icon={<PlusCircle className="h-5 w-5 text-emerald-400" />}
          onClose={() => setIsDrawerOpen(false)}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-2 p-1 bg-neutral-950 rounded-xl border border-neutral-800">
                <button
                  type="button"
                  onClick={() => {
                    setType("income");
                    setCategory("Penjualan");
                  }}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    type === "income"
                      ? "bg-emerald-500 text-white"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  + Pemasukan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setType("expense");
                    setCategory("Bahan Baku");
                  }}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    type === "expense"
                      ? "bg-rose-500 text-white"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  - Pengeluaran
                </button>
              </div>

              <div>
                <label className="text-xs text-neutral-400">Nominal (Rp)</label>
                <input
                  type="number"
                  placeholder="Contoh: 50000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-neutral-100 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs text-neutral-400">Kategori</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-neutral-100 focus:outline-none focus:border-emerald-500"
                >
                  {type === "income" ? (
                    <>
                      <option value="Penjualan">Penjualan Harian</option>
                      <option value="Investasi/Modal">Suntikan Modal</option>
                      <option value="Lainnya">Pemasukan Lainnya</option>
                    </>
                  ) : (
                    <>
                      <option value="Bahan Baku">Beli Bahan Baku</option>
                      <option value="Sewa & Sewa Alat">Sewa Tempat / Alat</option>
                      <option value="Gaji Karyawan">Gaji / Konsumsi</option>
                      <option value="Listrik & Air">Operasional (Listrik/Air/Gas)</option>
                      <option value="Pemasaran">Promosi / Iklan</option>
                      <option value="Lainnya">Pengeluaran Lainnya</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="text-xs text-neutral-400">Keterangan / Catatan</label>
                <input
                  type="text"
                  placeholder="Misal: Beli Kopi 2kg & Gula 5kg"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-neutral-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-1/2 py-2.5 bg-neutral-800 text-neutral-300 font-semibold rounded-xl text-sm hover:bg-neutral-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-1/2 py-2.5 font-bold rounded-xl text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    type === "income"
                      ? "bg-emerald-500 text-white hover:bg-emerald-400"
                      : "bg-rose-500 hover:bg-rose-400 text-white"
                  }`}
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Simpan"
                  )}
                </button>
              </div>
            </form>
        </SideDrawer>
      )}
      </div>
    </div>
  );
}
