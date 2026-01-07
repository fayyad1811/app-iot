import React, { useEffect, useState } from "react";
import { Head } from "@inertiajs/react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

type Alat = {
  id: number;
  kode_alat: string;
  nama_alat: string;
  jenis_alat: string;
  lokasi: string;
  status: string;
};

export default function Index() {
  const [alats, setAlats] = useState<Alat[]>([]);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({
    kode_alat: "",
    nama_alat: "",
    jenis_alat: "",
    lokasi: "",
    status: "aktif",
  });
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    fetchAlats();
  }, []);

  function fetchAlats() {
    setLoading(true);
    axios
      .get("/api/alat")
      .then((res) => setAlats(res.data.data || []))
      .finally(() => setLoading(false));
  }

  function resetForm() {
    setForm({ kode_alat: "", nama_alat: "", jenis_alat: "", lokasi: "", status: "aktif" });
    setEditingId(null);
    setErrors({});
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setProcessing(true);
    setErrors({});

    if (editingId) {
      axios
        .put(`/api/alat/${editingId}`, form)
        .then((res) => {
          // update list
          setAlats((prev) => prev.map((a) => (a.id === editingId ? res.data.data : a)));
          resetForm();
          setMessage('Data berhasil diperbarui');
          setTimeout(() => setMessage(''), 3000);
        })
        .catch((err) => {
          if (err.response?.status === 422) setErrors(err.response.data.errors || {});
        })
        .finally(() => setProcessing(false));
    } else {
      axios
        .post(`/api/alat`, form)
        .then((res) => {
          setAlats((prev) => [res.data.data, ...prev]);
          resetForm();          setMessage('Alat berhasil ditambahkan');
          setTimeout(() => setMessage(''), 3000);        })
        .catch((err) => {
          if (err.response?.status === 422) setErrors(err.response.data.errors || {});
        })
        .finally(() => setProcessing(false));
    }
  }

  function editAlat(a: Alat) {
    setEditingId(a.id);
    setForm({ kode_alat: a.kode_alat, nama_alat: a.nama_alat, jenis_alat: a.jenis_alat, lokasi: a.lokasi, status: a.status });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteAlat(id: number) {
    if (!confirm("Hapus alat ini?")) return;
    axios.delete(`/api/alat/${id}`).then(() => {
      setAlats((prev) => prev.filter((a) => a.id !== id));
      setMessage('Data berhasil dihapus');
      setTimeout(() => setMessage(''), 3000);
    });
  }

  return (
    <>
      <Head>
        <title>Alat Elektromedis</title>
      </Head>

      <h1 className="mb-4 text-2xl font-semibold">Alat Elektromedis</h1>

      {message && (
        <div className="mb-4">
          <Alert>
            <AlertTitle>Berhasil</AlertTitle>
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        </div>
      )}

      <Card className="p-4 mb-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium">Kode Alat</label>
            <Input name="kode_alat" value={form.kode_alat} onChange={handleChange} />
            {errors.kode_alat && <p className="mt-1 text-sm text-destructive">{errors.kode_alat[0]}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Nama Alat</label>
            <Input name="nama_alat" value={form.nama_alat} onChange={handleChange} />
            {errors.nama_alat && <p className="mt-1 text-sm text-destructive">{errors.nama_alat[0]}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Jenis</label>
            <Input name="jenis_alat" value={form.jenis_alat} onChange={handleChange} />
            {errors.jenis_alat && <p className="mt-1 text-sm text-destructive">{errors.jenis_alat[0]}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Lokasi</label>
            <Input name="lokasi" value={form.lokasi} onChange={handleChange} />
            {errors.lokasi && <p className="mt-1 text-sm text-destructive">{errors.lokasi[0]}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Status</label>
            <select name="status" value={form.status} onChange={handleChange} className="mt-1 block w-full rounded-md border px-3 py-2">
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
            {errors.status && <p className="mt-1 text-sm text-destructive">{errors.status[0]}</p>}
          </div>

          <div className="flex items-end gap-2">
            <Button type="submit" disabled={processing}>{editingId ? "Update" : "Tambah"}</Button>
            <Button type="button" variant="outline" onClick={resetForm}>Reset</Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr>
                <th className="text-left p-2">#</th>
                <th className="text-left p-2">Kode</th>
                <th className="text-left p-2">Nama</th>
                <th className="text-left p-2">Jenis</th>
                <th className="text-left p-2">Lokasi</th>
                <th className="text-left p-2">Status</th>
                <th className="text-left p-2">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={7} className="p-4 text-center">Memuat...</td>
                </tr>
              )}

              {!loading && alats.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-4 text-center">Belum ada data.</td>
                </tr>
              )}

              {alats.map((a, i) => (
                <tr key={a.id} className="border-t">
                  <td className="p-2">{i + 1}</td>
                  <td className="p-2">{a.kode_alat}</td>
                  <td className="p-2">{a.nama_alat}</td>
                  <td className="p-2">{a.jenis_alat}</td>
                  <td className="p-2">{a.lokasi}</td>
                  <td className="p-2">{a.status}</td>
                  <td className="p-2 flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => editAlat(a)}>Edit</Button>
                    <Button size="sm" variant="destructive" onClick={() => deleteAlat(a.id)}>Hapus</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
