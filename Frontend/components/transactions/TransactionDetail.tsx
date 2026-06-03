"use client";

import { X, Trash2 } from "lucide-react";
import type { Transaction } from "@/lib/api";

const formatRupiah  = (v: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(v);

const formatTanggal = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

interface Props {
  transaction:   Transaction;
  loadingDetail?: boolean;
  onClose:       () => void;
  onDelete:      (id: string) => void;
}

export default function TransactionDetail({ transaction: tx, loadingDetail = false, onClose, onDelete }: Props) {
  return (
    <>
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" onClick={onClose} />

      <div className="fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Detail Transaksi</h3>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Toko + total */}
          <div className="bg-slate-50 rounded-2xl p-4 text-center">
            <p className="text-xs text-slate-400 mb-1">{tx.kategori}</p>
            <p className="text-lg font-bold text-slate-900 mb-1">{tx.nama_toko ?? "—"}</p>
            <p className="text-3xl font-bold text-slate-900">{formatRupiah(tx.total)}</p>
            <p className="text-xs text-slate-400 mt-2">{formatTanggal(tx.tanggal)}</p>
          </div>

          {/* Item list */}
          {loadingDetail && (
            <div className="space-y-2">
              <div className="h-3 w-24 bg-slate-100 rounded animate-pulse" />
              {[1,2,3].map((i) => (
                <div key={i} className="h-8 bg-slate-50 rounded-lg animate-pulse" />
              ))}
            </div>
          )}
          {!loadingDetail && tx.items && tx.items.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
                Item Belanja ({tx.items.length})
              </p>
              <div className="space-y-2">
                {tx.items.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-md bg-slate-100 text-xs text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="text-sm text-slate-700 leading-snug">
                        {typeof item === "string" ? item : item.text}
                      </span>
                      {typeof item === "object" && item.category && (
                        <span className="ml-2 text-xs text-slate-400">({item.category})</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {!loadingDetail && (!tx.items || tx.items.length === 0) && tx.receipt_id && (
            <p className="text-sm text-slate-400 italic">Tidak ada item terdeteksi</p>
          )}

          {/* Metadata */}
          <div className="bg-slate-50 rounded-xl p-4 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">ID Transaksi</span>
              <span className="text-slate-700 font-mono text-xs">{tx.id.slice(0, 8).toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Metode input</span>
              <span className="text-slate-700">{tx.receipt_id ? "Scan OCR" : "Manual"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Jumlah item</span>
              <span className="text-slate-700">{tx.items?.length ?? 0} item</span>
            </div>
            {tx.notes && (
              <div className="flex justify-between">
                <span className="text-slate-500">Catatan</span>
                <span className="text-slate-700 text-right max-w-[180px] truncate">{tx.notes}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-5 py-4 border-t border-slate-100">
          <button onClick={() => onDelete(tx.id)}
            className="w-full flex items-center justify-center gap-2 border border-red-200 text-red-500 text-sm font-medium py-2.5 rounded-xl hover:bg-red-50 transition-colors">
            <Trash2 className="w-3.5 h-3.5" /> Hapus Transaksi
          </button>
        </div>
      </div>
    </>
  );
}
