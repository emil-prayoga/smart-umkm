"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Package, Edit2, Trash2, Loader2 } from "lucide-react";
import Pagination from "@/components/Pagination";
import { addProduct, deleteProduct, getProducts, updateProduct } from "@/lib/data/workspace-data";
import type { ProductRecord } from "@/lib/data/types";
import DirectionalReveal from "@/components/motion/DirectionalReveal";
import ExpandableDataTable from "@/components/ExpandableDataTable";
import SideDrawer from "@/components/SideDrawer";
import AdaptiveFilterPanel from "@/components/AdaptiveFilterPanel";

const PAGE_SIZE = 5;

export default function ProductContent({ isDemo = false }: { isDemo?: boolean }) {
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [stock, setStock] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterMinPrice, setFilterMinPrice] = useState("");
  const [filterMaxPrice, setFilterMaxPrice] = useState("");
  const [filterStock, setFilterStock] = useState("all");
  const [draftCategory, setDraftCategory] = useState("");
  const [draftMinPrice, setDraftMinPrice] = useState("");
  const [draftMaxPrice, setDraftMaxPrice] = useState("");
  const [draftStock, setDraftStock] = useState("all");

  const fetchProducts = useCallback(async () => {
    try {
      setProducts(await getProducts(isDemo ? "demo" : "user"));
    } catch (err) {
      console.error("Unexpected error:", err);
    } finally {
      setLoading(false);
    }
  }, [isDemo]);

  useEffect(() => {
    // This effect synchronizes the inventory with the selected data source.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = products.filter((product) =>
    (!filterCategory || product.category === filterCategory) &&
    (!filterMinPrice || product.price >= Number(filterMinPrice)) &&
    (!filterMaxPrice || product.price <= Number(filterMaxPrice)) &&
    (filterStock === "all" || (filterStock === "available" ? product.stock > 0 : product.stock === 0))
  );
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const resetForm = () => {
    setName("");
    setCategory("");
    setPrice("");
    setCostPrice("");
    setStock("");
    setEditingId("");
  };

  const handleOpenAdd = () => {
    if (isDemo) return;
    resetForm();
    setIsDrawerOpen(true);
  };

  const handleOpenEdit = (product: ProductRecord) => {
    if (isDemo) return;
    setEditingId(product.id);
    setName(product.name);
    setCategory(product.category);
    setPrice(String(product.price));
    setCostPrice(String(product.cost_price));
    setStock(String(product.stock));
    setIsDrawerOpen(true);
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDemo) return;
    setLoading(true);

    const updatedData = {
      name,
      category,
      price: Number(price),
      cost_price: Number(costPrice),
      stock: Number(stock),
    };

    try {
      await updateProduct("user", editingId, updatedData);
    } catch (error) {
      setLoading(false);
      alert("Gagal memperbarui produk: " + (error instanceof Error ? error.message : String(error)));
      return;
    }
    setLoading(false);

    const updatedList = products.map((product) =>
      product.id === editingId ? { ...product, ...updatedData } : product
    );

    setProducts(updatedList);
    resetForm();
    setIsDrawerOpen(false);
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDemo) return;

    if (!name || !price || !costPrice || !stock) {
      return alert("Mohon isi field yang wajib!");
    }

    setLoading(true);

    try {
      await addProduct("user", {
        name,
        category: category || "Umum",
        price: Number(price),
        cost_price: Number(costPrice),
        stock: Number(stock) || 0,
      });
    } catch (error) {
      alert("Gagal menambah produk: " + (error instanceof Error ? error.message : String(error)));
      setLoading(false);
      return;
    }
    resetForm();
    setIsDrawerOpen(false);
    setCurrentPage(1);
    fetchProducts();
  };

  const handleDeleteProduct = async (idYangMauDihapus: string) => {
    if (isDemo) return;
    const yakin = confirm("Yakin ingin menghapus produk ini?");
    if (yakin) {
      try {
        await deleteProduct("user", idYangMauDihapus);

        const filteredProducts = products.filter(
          (item) => item.id !== idYangMauDihapus
        );
        setProducts(filteredProducts);
        setCurrentPage((page) =>
          Math.min(page, Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE)))
        );
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "Gagal menghapus produk";
        alert("Gagal menghapus data: " + msg);
      }
    }
  };

  const renderStockBadge = (stockNum: number) => {
    if (stockNum === 0) {
      return (
        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
          Habis
        </span>
      );
    } else if (stockNum <= 10) {
      return (
        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          Menipis ({stockNum})
        </span>
      );
    } else {
      return (
        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          Aman ({stockNum})
        </span>
      );
    }
  };

  return (
    <div className="side-drawer-workspace">
    <div className="side-drawer-table space-y-8 p-8">
      {/* HEADER */}
      <DirectionalReveal className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-6" direction="left">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-emerald-400">
            Manajemen Produk & Stok
          </h1>
          <p className="text-neutral-400 text-sm mt-1">
            Kelola inventaris, kategori, harga HPP vs jual, dan pantau stok barang usaha Anda.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
        <AdaptiveFilterPanel
          title="Filter Produk"
          activeCount={[filterCategory, filterMinPrice, filterMaxPrice, filterStock !== "all"].filter(Boolean).length}
          onApply={() => { setFilterCategory(draftCategory); setFilterMinPrice(draftMinPrice); setFilterMaxPrice(draftMaxPrice); setFilterStock(draftStock); setCurrentPage(1); }}
          onReset={() => { setDraftCategory(""); setDraftMinPrice(""); setDraftMaxPrice(""); setDraftStock("all"); setFilterCategory(""); setFilterMinPrice(""); setFilterMaxPrice(""); setFilterStock("all"); setCurrentPage(1); }}
        >
          <div className="adaptive-filter-fields">
            <label>Kategori<select value={draftCategory} onChange={(event) => setDraftCategory(event.target.value)}><option value="">Semua kategori</option>{Array.from(new Set(products.map((product) => product.category))).sort().map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
            <fieldset><legend>Rentang harga jual (Rp)</legend><div className="adaptive-filter-range"><input aria-label="Harga minimum" type="number" min="0" placeholder="Minimum" value={draftMinPrice} onChange={(event) => setDraftMinPrice(event.target.value)} /><input aria-label="Harga maksimum" type="number" min="0" placeholder="Maksimum" value={draftMaxPrice} onChange={(event) => setDraftMaxPrice(event.target.value)} /></div></fieldset>
            <fieldset><legend>Status stok</legend><label className="adaptive-filter-choice"><input type="radio" name="product-stock-filter" checked={draftStock === "all"} onChange={() => setDraftStock("all")} /> Semua</label><label className="adaptive-filter-choice"><input type="radio" name="product-stock-filter" checked={draftStock === "available"} onChange={() => setDraftStock("available")} /> Tersedia</label><label className="adaptive-filter-choice"><input type="radio" name="product-stock-filter" checked={draftStock === "empty"} onChange={() => setDraftStock("empty")} /> Stok habis</label></fieldset>
          </div>
        </AdaptiveFilterPanel>
        <button
          onClick={handleOpenAdd}
          disabled={isDemo}
          hidden={isDemo}
          className="w-fit text-center flex items-center gap-2 bg-linear-to-r from-emerald-500 to-teal-500 text-neutral-950 font-bold px-5 py-2.5 rounded-xl text-sm hover:opacity-90 transition-all shadow-lg shadow-emerald-950/40"
        >
          <Plus className="w-4 h-4" /> Tambah Produk
        </button>
        </div>
      </DirectionalReveal>

      {/* TABEL LIST PRODUK */}
      <DirectionalReveal className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-4" direction="up">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Package className="w-5 h-5 text-emerald-400" /> Daftar Inventaris Produk
        </h2>

          <div className="flex items-center justify-between gap-3"><span className="text-xs text-neutral-500">{filteredProducts.length} produk</span></div>
          {loading && products.length === 0 ? (
          <div className="text-sm text-neutral-500 py-8 flex items-center justify-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
            <span>Memuat data inventaris...</span>
          </div>
        ) : filteredProducts.length === 0 ? (
          <p className="text-sm text-neutral-500 py-8 text-center">
            {products.length === 0 ? <>Belum ada produk. Klik tombol &quot;Tambah Produk&quot; untuk membuat data pertama Anda!</> : "Tidak ada produk yang cocok dengan filter ini."}
          </p>
        ) : (
          <>
          <ExpandableDataTable<ProductRecord>
            label="Daftar inventaris produk"
            rows={paginatedProducts}
            getRowKey={(item) => item.id}
            columns={[
              { key: "name", label: "Nama Produk", summary: true, render: (item) => <span className="font-medium text-neutral-100">{item.name}</span> },
              { key: "price", label: "Harga Jual", summary: true, render: (item) => <span className="font-semibold">Rp {item.price.toLocaleString("id-ID")}</span> },
              { key: "stock", label: "Status Stok", summary: true, render: (item) => renderStockBadge(item.stock) },
              { key: "category", label: "Kategori", render: (item) => item.category },
              { key: "cost", label: "HPP (Modal)", render: (item) => `Rp ${item.cost_price.toLocaleString("id-ID")}` },
              { key: "profit", label: "Laba / Unit", render: (item) => <span className="font-medium text-emerald-400">+Rp {(item.price - item.cost_price).toLocaleString("id-ID")}</span> },
              ...(!isDemo ? [{ key: "actions", label: "Aksi", render: (item: ProductRecord) => (
                <div className="flex w-full items-center justify-start gap-2">
                  <button type="button" onClick={() => handleOpenEdit(item)} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-emerald-500/10 p-2 text-emerald-400 hover:bg-emerald-500 hover:text-neutral-950" title="Edit Produk" aria-label={`Edit ${item.name}`}><Edit2 className="h-4 w-4" /></button>
                  <button type="button" onClick={() => handleDeleteProduct(item.id)} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-rose-500/10 p-2 text-rose-400 hover:bg-rose-500 hover:text-white" title="Hapus Produk" aria-label={`Hapus ${item.name}`}><Trash2 className="h-4 w-4" /></button>
                </div>
              ) }] : []),
            ]}
          />
          <Pagination
            page={currentPage}
            pageSize={PAGE_SIZE}
            totalItems={filteredProducts.length}
            onPageChange={setCurrentPage}
            label="produk"
          />
          </>
        )}
      </DirectionalReveal>
      </div>
      {/* DRAWER FORM */}
      {isDrawerOpen && (
        <SideDrawer
          title={editingId ? "Edit Produk" : "Tambah Produk Baru"}
          description="Perbarui informasi produk dan stok inventaris."
          icon={<Package className="h-5 w-5 text-emerald-400" />}
          onClose={() => setIsDrawerOpen(false)}
        >
            <form
              onSubmit={editingId ? handleUpdateProduct : handleAddProduct}
              className="space-y-3"
            >
              <div>
                <label className="text-xs text-neutral-400">Nama Produk *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Kopi Susu Aren"
                  className="w-full mt-1 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-neutral-100"
                />
              </div>

              <div>
                <label className="text-xs text-neutral-400">Kategori</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Minuman / Makanan"
                  className="w-full mt-1 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-neutral-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-400">Harga Jual (Rp) *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="15000"
                    className="w-full mt-1 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-neutral-100"
                  />
                </div>
                <div>
                  <label className="text-xs text-neutral-400">Modal / HPP (Rp) *</label>
                  <input
                    type="number"
                    required
                    value={costPrice}
                    onChange={(e) => setCostPrice(e.target.value)}
                    placeholder="8000"
                    className="w-full mt-1 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-neutral-100"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-400">Stok Barang *</label>
                <input
                  type="number"
                  required
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="50"
                  className="w-full mt-1 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-neutral-100"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-1/2 py-2.5 bg-neutral-800 text-neutral-300 font-semibold rounded-xl text-sm hover:bg-neutral-700 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-1/2 py-2.5 bg-emerald-500 text-white font-semibold rounded-xl text-sm hover:bg-emerald-400 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingId ? "Simpan Perubahan" : "Simpan Produk"}
                </button>
              </div>
            </form>
        </SideDrawer>
      )}


      </div>
  );
}
