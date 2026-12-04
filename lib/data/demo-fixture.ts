import type { ProductRecord, TransactionRecord } from "./types";

export const DEMO_STORE = {
  name: "Kedai Rasa",
  category: "Makanan & Minuman",
  location: "Bandung",
};

export const DEMO_PRODUCTS: ProductRecord[] = [
  { id: "demo-p-1", name: "Kopi Susu", category: "Minuman", price: 18000, cost_price: 8500, stock: 7, created_at: "2026-11-08T08:00:00.000Z" },
  { id: "demo-p-2", name: "Kopi Jahe", category: "Minuman", price: 20000, cost_price: 9200, stock: 24, created_at: "2026-11-07T08:00:00.000Z" },
  { id: "demo-p-3", name: "Roti Bakar", category: "Makanan", price: 22000, cost_price: 12000, stock: 16, created_at: "2026-11-06T08:00:00.000Z" },
  { id: "demo-p-4", name: "Es Lemon", category: "Minuman", price: 16000, cost_price: 7000, stock: 4, created_at: "2026-11-05T08:00:00.000Z" },
  { id: "demo-p-5", name: "Pisgor", category: "Makanan", price: 19000, cost_price: 10500, stock: 12, created_at: "2026-11-04T08:00:00.000Z" },
  { id: "demo-p-6", name: "Americano", category: "Minuman", price: 15000, cost_price: 6000, stock: 31, created_at: "2026-11-03T08:00:00.000Z" },
  { id: "demo-p-7", name: "Matcha", category: "Minuman", price: 23000, cost_price: 11000, stock: 18, created_at: "2026-11-02T08:00:00.000Z" },
  { id: "demo-p-8", name: "Cokelat", category: "Minuman", price: 22000, cost_price: 10500, stock: 15, created_at: "2026-11-01T08:00:00.000Z" },
  { id: "demo-p-9", name: "Kentang", category: "Makanan", price: 17000, cost_price: 8500, stock: 20, created_at: "2026-10-31T08:00:00.000Z" },
  { id: "demo-p-10", name: "Sandwich", category: "Makanan", price: 25000, cost_price: 13500, stock: 8, created_at: "2026-10-30T08:00:00.000Z" },
  { id: "demo-p-11", name: "Donat", category: "Makanan", price: 12000, cost_price: 5500, stock: 26, created_at: "2026-10-29T08:00:00.000Z" },
  { id: "demo-p-12", name: "Rice Bowl", category: "Makanan", price: 28000, cost_price: 16000, stock: 14, created_at: "2026-10-28T08:00:00.000Z" },
];

export const DEMO_TRANSACTIONS: TransactionRecord[] = [
  { id: "demo-t-1", created_at: "2026-11-08T09:30:00.000Z", type: "income", amount: 486000, category: "Penjualan", description: "Penjualan kopi susu dan pisgor" },
  { id: "demo-t-2", created_at: "2026-11-08T07:10:00.000Z", type: "expense", amount: 185000, category: "Bahan Baku", description: "Susu dan biji kopi" },
  { id: "demo-t-3", created_at: "2026-11-07T13:45:00.000Z", type: "income", amount: 735000, category: "Penjualan", description: "Penjualan kopi jahe dan roti bakar" },
  { id: "demo-t-4", created_at: "2026-11-07T08:15:00.000Z", type: "expense", amount: 220000, category: "Bahan Baku", description: "Persediaan bahan makanan" },
  { id: "demo-t-5", created_at: "2026-11-06T14:20:00.000Z", type: "income", amount: 628000, category: "Penjualan", description: "Penjualan americano dan matcha" },
  { id: "demo-t-6", created_at: "2026-11-06T10:00:00.000Z", type: "expense", amount: 90000, category: "Operasional", description: "Gas dan air" },
  { id: "demo-t-7", created_at: "2026-11-05T16:30:00.000Z", type: "income", amount: 552000, category: "Penjualan", description: "Pesanan sandwich dan rice bowl" },
  { id: "demo-t-8", created_at: "2026-11-05T08:20:00.000Z", type: "expense", amount: 175000, category: "Bahan Baku", description: "Roti dan topping" },
  { id: "demo-t-9", created_at: "2026-11-04T15:10:00.000Z", type: "income", amount: 694000, category: "Penjualan", description: "Penjualan es lemon dan cokelat" },
  { id: "demo-t-10", created_at: "2026-11-03T11:25:00.000Z", type: "income", amount: 438000, category: "Penjualan", description: "Penjualan donat dan kentang" },
  { id: "demo-t-11", created_at: "2026-11-02T12:40:00.000Z", type: "income", amount: 385000, category: "Penjualan", description: "Penjualan menu minuman" },
  { id: "demo-t-12", created_at: "2026-11-01T09:15:00.000Z", type: "expense", amount: 145000, category: "Operasional", description: "Kemasan dan perlengkapan" },

  { id: "demo-t-13", created_at: "2026-10-31T10:30:00.000Z", type: "income", amount: 520000, category: "Penjualan", description: "Penjualan kopi susu dan donat" },
  { id: "demo-t-14", created_at: "2026-10-31T08:00:00.000Z", type: "expense", amount: 125000, category: "Bahan Baku", description: "Pembelian gula dan susu" },
  { id: "demo-t-15", created_at: "2026-10-30T14:20:00.000Z", type: "income", amount: 675000, category: "Penjualan", description: "Penjualan rice bowl dan es lemon" },
  { id: "demo-t-16", created_at: "2026-10-30T07:30:00.000Z", type: "expense", amount: 210000, category: "Bahan Baku", description: "Pembelian bahan dapur" },
  { id: "demo-t-17", created_at: "2026-10-29T15:00:00.000Z", type: "income", amount: 458000, category: "Penjualan", description: "Penjualan roti bakar dan kopi" },
  { id: "demo-t-18", created_at: "2026-10-28T13:10:00.000Z", type: "income", amount: 590000, category: "Penjualan", description: "Penjualan sandwich dan pisgor" },
  { id: "demo-t-19", created_at: "2026-10-28T08:15:00.000Z", type: "expense", amount: 160000, category: "Operasional", description: "Pembelian gas dan air" },
  { id: "demo-t-20", created_at: "2026-10-27T16:20:00.000Z", type: "income", amount: 720000, category: "Penjualan", description: "Penjualan menu harian" },
  { id: "demo-t-21", created_at: "2026-10-26T12:30:00.000Z", type: "income", amount: 395000, category: "Penjualan", description: "Penjualan americano dan matcha" },
  { id: "demo-t-22", created_at: "2026-10-26T07:45:00.000Z", type: "expense", amount: 95000, category: "Bahan Baku", description: "Pembelian buah dan bahan minuman" },
  { id: "demo-t-23", created_at: "2026-10-25T14:40:00.000Z", type: "income", amount: 640000, category: "Penjualan", description: "Penjualan makanan ringan" },
  { id: "demo-t-24", created_at: "2026-10-24T11:20:00.000Z", type: "income", amount: 485000, category: "Penjualan", description: "Penjualan kopi dan snack" },
  { id: "demo-t-25", created_at: "2026-10-24T08:00:00.000Z", type: "expense", amount: 180000, category: "Bahan Baku", description: "Pembelian tepung dan telur" },
  { id: "demo-t-26", created_at: "2026-10-23T15:30:00.000Z", type: "income", amount: 780000, category: "Penjualan", description: "Pesanan pelanggan" },
  { id: "demo-t-27", created_at: "2026-10-22T13:45:00.000Z", type: "income", amount: 560000, category: "Penjualan", description: "Penjualan menu makanan" },
  { id: "demo-t-28", created_at: "2026-10-22T08:10:00.000Z", type: "expense", amount: 135000, category: "Operasional", description: "Biaya listrik" },
  { id: "demo-t-29", created_at: "2026-10-21T16:00:00.000Z", type: "income", amount: 625000, category: "Penjualan", description: "Penjualan kopi dan dessert" },
  { id: "demo-t-30", created_at: "2026-10-20T12:15:00.000Z", type: "income", amount: 445000, category: "Penjualan", description: "Penjualan siang" },
  { id: "demo-t-31", created_at: "2026-10-19T14:30:00.000Z", type: "income", amount: 695000, category: "Penjualan", description: "Penjualan makanan dan minuman" },
  { id: "demo-t-32", created_at: "2026-10-19T08:20:00.000Z", type: "expense", amount: 250000, category: "Bahan Baku", description: "Restok bahan makanan" },
  { id: "demo-t-33", created_at: "2026-10-18T11:45:00.000Z", type: "income", amount: 510000, category: "Penjualan", description: "Penjualan akhir pekan" },
  { id: "demo-t-34", created_at: "2026-10-17T15:10:00.000Z", type: "income", amount: 825000, category: "Penjualan", description: "Pesanan rombongan" },
  { id: "demo-t-35", created_at: "2026-10-17T07:50:00.000Z", type: "expense", amount: 175000, category: "Bahan Baku", description: "Pembelian kopi dan cokelat" },
  { id: "demo-t-36", created_at: "2026-10-16T13:30:00.000Z", type: "income", amount: 470000, category: "Penjualan", description: "Penjualan menu favorit" },
  { id: "demo-t-37", created_at: "2026-10-15T16:45:00.000Z", type: "income", amount: 610000, category: "Penjualan", description: "Penjualan sore" },
  { id: "demo-t-38", created_at: "2026-10-15T08:30:00.000Z", type: "expense", amount: 115000, category: "Operasional", description: "Pembelian perlengkapan" },
  { id: "demo-t-39", created_at: "2026-10-14T12:20:00.000Z", type: "income", amount: 535000, category: "Penjualan", description: "Penjualan harian" },
  { id: "demo-t-40", created_at: "2026-10-13T15:40:00.000Z", type: "income", amount: 750000, category: "Penjualan", description: "Pesanan pelanggan" },
  { id: "demo-t-41", created_at: "2026-10-12T11:10:00.000Z", type: "income", amount: 420000, category: "Penjualan", description: "Penjualan minuman" },
  { id: "demo-t-42", created_at: "2026-10-12T07:30:00.000Z", type: "expense", amount: 190000, category: "Bahan Baku", description: "Restok bahan minuman" },
  { id: "demo-t-43", created_at: "2026-10-11T14:50:00.000Z", type: "income", amount: 685000, category: "Penjualan", description: "Penjualan akhir pekan" },
  { id: "demo-t-44", created_at: "2026-10-10T13:25:00.000Z", type: "income", amount: 575000, category: "Penjualan", description: "Penjualan makanan" },
  { id: "demo-t-45", created_at: "2026-10-10T08:10:00.000Z", type: "expense", amount: 155000, category: "Operasional", description: "Biaya kebersihan dan air" },
  { id: "demo-t-46", created_at: "2026-10-09T16:15:00.000Z", type: "income", amount: 790000, category: "Penjualan", description: "Pesanan kantor" },
  { id: "demo-t-47", created_at: "2026-10-08T12:40:00.000Z", type: "income", amount: 465000, category: "Penjualan", description: "Penjualan kopi dan snack" },
  { id: "demo-t-48", created_at: "2026-10-07T09:20:00.000Z", type: "expense", amount: 225000, category: "Bahan Baku", description: "Pembelian stok dapur" },
  { id: "demo-t-49", created_at: "2026-10-06T15:35:00.000Z", type: "income", amount: 655000, category: "Penjualan", description: "Penjualan menu lengkap" },
  { id: "demo-t-50", created_at: "2026-10-05T11:50:00.000Z", type: "income", amount: 580000, category: "Penjualan", description: "Penjualan harian" },

  { id: "demo-t-51", created_at: "2026-10-04T14:20:00.000Z", type: "income", amount: 525000, category: "Penjualan", description: "Penjualan kopi susu dan donat" },
  { id: "demo-t-52", created_at: "2026-10-04T08:10:00.000Z", type: "expense", amount: 165000, category: "Bahan Baku", description: "Pembelian susu dan gula" },
  { id: "demo-t-53", created_at: "2026-10-03T15:30:00.000Z", type: "income", amount: 680000, category: "Penjualan", description: "Penjualan rice bowl dan minuman" },
  { id: "demo-t-54", created_at: "2026-10-03T07:40:00.000Z", type: "expense", amount: 120000, category: "Operasional", description: "Biaya kebersihan" },
  { id: "demo-t-55", created_at: "2026-10-02T13:15:00.000Z", type: "income", amount: 445000, category: "Penjualan", description: "Penjualan roti bakar dan kopi" },
  { id: "demo-t-56", created_at: "2026-10-01T16:20:00.000Z", type: "income", amount: 720000, category: "Penjualan", description: "Penjualan menu sore" },
  { id: "demo-t-57", created_at: "2026-09-30T12:10:00.000Z", type: "income", amount: 490000, category: "Penjualan", description: "Penjualan sandwich dan kentang" },
  { id: "demo-t-58", created_at: "2026-09-30T08:00:00.000Z", type: "expense", amount: 230000, category: "Bahan Baku", description: "Restok bahan makanan" },
  { id: "demo-t-59", created_at: "2026-09-29T15:45:00.000Z", type: "income", amount: 615000, category: "Penjualan", description: "Penjualan kopi dan cokelat" },
  { id: "demo-t-60", created_at: "2026-09-28T11:30:00.000Z", type: "income", amount: 380000, category: "Penjualan", description: "Penjualan minuman" },
  { id: "demo-t-61", created_at: "2026-09-27T14:50:00.000Z", type: "income", amount: 750000, category: "Penjualan", description: "Penjualan akhir pekan" },
  { id: "demo-t-62", created_at: "2026-09-27T07:50:00.000Z", type: "expense", amount: 195000, category: "Bahan Baku", description: "Pembelian kopi dan tepung" },
  { id: "demo-t-63", created_at: "2026-09-26T13:20:00.000Z", type: "income", amount: 540000, category: "Penjualan", description: "Penjualan pisgor dan roti bakar" },
  { id: "demo-t-64", created_at: "2026-09-25T16:10:00.000Z", type: "income", amount: 665000, category: "Penjualan", description: "Penjualan rice bowl" },
  { id: "demo-t-65", created_at: "2026-09-25T08:30:00.000Z", type: "expense", amount: 140000, category: "Operasional", description: "Biaya listrik dan air" },
  { id: "demo-t-66", created_at: "2026-09-24T12:45:00.000Z", type: "income", amount: 420000, category: "Penjualan", description: "Penjualan americano dan matcha" },
  { id: "demo-t-67", created_at: "2026-09-23T15:20:00.000Z", type: "income", amount: 585000, category: "Penjualan", description: "Penjualan menu harian" },
  { id: "demo-t-68", created_at: "2026-09-22T11:15:00.000Z", type: "income", amount: 475000, category: "Penjualan", description: "Penjualan donat dan sandwich" },
  { id: "demo-t-69", created_at: "2026-09-22T07:45:00.000Z", type: "expense", amount: 175000, category: "Bahan Baku", description: "Pembelian telur dan roti" },
  { id: "demo-t-70", created_at: "2026-09-21T14:30:00.000Z", type: "income", amount: 710000, category: "Penjualan", description: "Penjualan menu lengkap" },
  { id: "demo-t-71", created_at: "2026-09-20T12:00:00.000Z", type: "income", amount: 395000, category: "Penjualan", description: "Penjualan kopi dan minuman" },
  { id: "demo-t-72", created_at: "2026-09-19T15:40:00.000Z", type: "income", amount: 625000, category: "Penjualan", description: "Pesanan pelanggan" },
  { id: "demo-t-73", created_at: "2026-09-19T08:20:00.000Z", type: "expense", amount: 205000, category: "Bahan Baku", description: "Restok bahan dapur" },
  { id: "demo-t-74", created_at: "2026-09-18T13:10:00.000Z", type: "income", amount: 485000, category: "Penjualan", description: "Penjualan makanan ringan" },
  { id: "demo-t-75", created_at: "2026-09-17T16:30:00.000Z", type: "income", amount: 780000, category: "Penjualan", description: "Pesanan kantor" },
  { id: "demo-t-76", created_at: "2026-09-16T11:40:00.000Z", type: "income", amount: 550000, category: "Penjualan", description: "Penjualan kopi dan roti" },
  { id: "demo-t-77", created_at: "2026-09-16T07:30:00.000Z", type: "expense", amount: 130000, category: "Operasional", description: "Pembelian kemasan" },
  { id: "demo-t-78", created_at: "2026-09-15T14:15:00.000Z", type: "income", amount: 640000, category: "Penjualan", description: "Penjualan rice bowl dan es lemon" },
  { id: "demo-t-79", created_at: "2026-09-14T12:25:00.000Z", type: "income", amount: 430000, category: "Penjualan", description: "Penjualan minuman dingin" },
  { id: "demo-t-80", created_at: "2026-09-13T15:50:00.000Z", type: "income", amount: 695000, category: "Penjualan", description: "Penjualan akhir pekan" },
  { id: "demo-t-81", created_at: "2026-09-13T08:10:00.000Z", type: "expense", amount: 185000, category: "Bahan Baku", description: "Pembelian bahan minuman" },
  { id: "demo-t-82", created_at: "2026-09-12T13:35:00.000Z", type: "income", amount: 520000, category: "Penjualan", description: "Penjualan pisgor dan kentang" },
  { id: "demo-t-83", created_at: "2026-09-11T16:45:00.000Z", type: "income", amount: 750000, category: "Penjualan", description: "Pesanan pelanggan" },
  { id: "demo-t-84", created_at: "2026-09-10T11:20:00.000Z", type: "income", amount: 465000, category: "Penjualan", description: "Penjualan kopi susu" },
  { id: "demo-t-85", created_at: "2026-09-10T07:50:00.000Z", type: "expense", amount: 220000, category: "Bahan Baku", description: "Restok bahan makanan" },
  { id: "demo-t-86", created_at: "2026-09-09T14:40:00.000Z", type: "income", amount: 610000, category: "Penjualan", description: "Penjualan menu harian" },
  { id: "demo-t-87", created_at: "2026-09-08T12:15:00.000Z", type: "income", amount: 390000, category: "Penjualan", description: "Penjualan americano dan cokelat" },
  { id: "demo-t-88", created_at: "2026-09-07T15:25:00.000Z", type: "income", amount: 680000, category: "Penjualan", description: "Penjualan makanan dan minuman" },
  { id: "demo-t-89", created_at: "2026-09-07T08:15:00.000Z", type: "expense", amount: 150000, category: "Operasional", description: "Biaya gas dan kebersihan" },
  { id: "demo-t-90", created_at: "2026-09-06T13:50:00.000Z", type: "income", amount: 575000, category: "Penjualan", description: "Penjualan roti dan kopi" },
  { id: "demo-t-91", created_at: "2026-09-05T16:00:00.000Z", type: "income", amount: 820000, category: "Penjualan", description: "Pesanan akhir pekan" },
  { id: "demo-t-92", created_at: "2026-09-04T11:35:00.000Z", type: "income", amount: 445000, category: "Penjualan", description: "Penjualan menu minuman" },
  { id: "demo-t-93", created_at: "2026-09-04T07:40:00.000Z", type: "expense", amount: 190000, category: "Bahan Baku", description: "Pembelian susu dan kopi" },
  { id: "demo-t-94", created_at: "2026-09-03T14:25:00.000Z", type: "income", amount: 650000, category: "Penjualan", description: "Penjualan sandwich dan rice bowl" },
  { id: "demo-t-95", created_at: "2026-09-02T12:50:00.000Z", type: "income", amount: 485000, category: "Penjualan", description: "Penjualan menu harian" },
  { id: "demo-t-96", created_at: "2026-09-01T15:15:00.000Z", type: "income", amount: 710000, category: "Penjualan", description: "Penjualan akhir bulan" },
  { id: "demo-t-97", created_at: "2026-09-01T08:00:00.000Z", type: "expense", amount: 240000, category: "Bahan Baku", description: "Restok bahan baku" },
  { id: "demo-t-98", created_at: "2026-08-31T13:30:00.000Z", type: "income", amount: 560000, category: "Penjualan", description: "Penjualan kopi dan makanan" },
  { id: "demo-t-99", created_at: "2026-08-30T16:20:00.000Z", type: "income", amount: 735000, category: "Penjualan", description: "Pesanan pelanggan" },
  { id: "demo-t-100", created_at: "2026-08-30T08:10:00.000Z", type: "expense", amount: 165000, category: "Operasional", description: "Biaya operasional harian" },
];

export const DEMO_INSIGHTS = {
  bundling: {
    title: "Paket Teman Ngopi",
    description: "Padukan Kopi Susu Aren dengan Roti Bakar Cokelat untuk menaikkan nilai pesanan.",
    suggestedPrice: "Rp 36.000",
  },
  promo: {
    title: "Sore Hemat",
    strategy: "Tawarkan potongan ringan untuk pembelian minuman dan camilan setelah pukul 15.00.",
    targetDays: "Senin–Jumat, pukul 15.00–17.00",
  },
  pricing: {
    title: "Jaga Margin Minuman",
    advice: "Tinjau biaya bahan Teh Lemon Madu dan pertahankan margin sebelum menambah diskon.",
  },
};

export const DEMO_ANALYTICS_TEXT = `• Produk dengan margin per unit tertinggi saat ini adalah Es Kopi Pandan. Pertimbangkan menonjolkannya pada menu.
• Teh Lemon Madu memiliki stok rendah. Periksa kebutuhan bahan sebelum jam ramai.
• Uji paket minuman dan camilan pada sore hari, lalu bandingkan hasil penjualan minggu berikutnya.

Catatan: Ini contoh insight demonstrasi yang dihitung dari data contoh, bukan prediksi AI langsung.`;

export const DEMO_IDEAS = [
  { title: "Paket Sarapan Praktis", description: "Kopi dan roti untuk pelanggan yang membutuhkan sarapan cepat.", estimatedCapital: "Rp 1.500.000", potentialProfit: "Margin contoh 35%", competitorAnalysis: "Bedakan paket melalui pilihan rasa dan layanan pesan-ambil." },
  { title: "Minuman Musiman", description: "Menu teh buah dengan bahan yang mudah disesuaikan per musim.", estimatedCapital: "Rp 2.000.000", potentialProfit: "Margin contoh 40%", competitorAnalysis: "Uji rasa dalam batch kecil dan bandingkan dengan menu minuman sekitar." },
  { title: "Snack Teman Kerja", description: "Paket camilan untuk pesanan rapat atau kebutuhan kantor sekitar.", estimatedCapital: "Rp 2.500.000", potentialProfit: "Margin contoh 32%", competitorAnalysis: "Tawarkan ukuran paket yang jelas dan jadwal pemesanan yang praktis." },
];

export function getDemoProducts(): ProductRecord[] {
  return DEMO_PRODUCTS
    .map((product) => ({ ...product }))
    .sort((a, b) => Date.parse(a.created_at ?? "1970-01-01") - Date.parse(b.created_at ?? "1970-01-01"));
}

export function getDemoTransactions(): TransactionRecord[] {
  return DEMO_TRANSACTIONS
    .map((transaction) => ({ ...transaction }))
    .sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));
}
