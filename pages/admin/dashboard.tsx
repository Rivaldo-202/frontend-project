"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // CEK LOGIN ADMIN
  useEffect(() => {
    const admin = localStorage.getItem("adminLogin");
    if (!admin) {
      window.location.href = "/admin/login";
  }

  }, []);

  // FETCH DATA
  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/registrations");
      const json = await res.json();
     if (json.success && Array.isArray(json.data)) {
        setData(json.data);
      } else {
        setData([]); // fallback kalau datanya tidak array
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("adminLogin");
    window.location.href = "/admin/login";
  };

  // DELETE
  const handleDelete = async (id: string) => {
  const confirmDelete = confirm("Yakin ingin menghapus data ini?");
  if (!confirmDelete) return;

  try {
    const res = await fetch(`http://localhost:5000/api/registrations/${id}`, {
      method: "DELETE",
    });

    const json = await res.json();

    if (json.success) {
      alert("Data berhasil dihapus!");
      fetchData(); // refresh data
    } else {
      alert("Gagal menghapus data");
    }
  } catch (err) {
    console.error("Delete error:", err);
    alert("Terjadi kesalahan saat menghapus");
  }
};

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ================= HEADER ADMIN ================= */}
      <header className="bg-white shadow-md px-8 py-4 flex justify-between items-center border-b border-gray-300">
        <h1 className="text-xl font-bold text-gray-800">
          Dashboard Admin
        </h1>

        <button
          onClick={handleLogout}
          className="text-black font-semibold hover:underline"
        >
          Logout
        </button>
      </header>

      {/* ================= CONTENT ================= */}
      <div className="p-8">
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Daftar Pendaftaran Anggota
        </h2>

        {loading ? (
          <p>Memuat data...</p>
        ) : data.length === 0 ? (
          <p className="text-gray-600">Belum ada pendaftaran anggota.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
              <thead className="bg-gray-200">
                <tr>
                  <th className="py-2 px-4 border">Nama Lengkap</th>
                  <th className="py-2 px-4 border">NIM</th>
                  <th className="py-2 px-4 border">Fakultas</th>
                  <th className="py-2 px-4 border">WhatsApp</th>
                  <th className="py-2 px-4 border">Alasan Bergabung</th>
                </tr>
              </thead>

              <tbody>
                {data.map((item: any, index: number) => (
                  <tr key={item._id} className="text-center border">
                    <td className="py-2 px-4 border">{item.namaLengkap}</td>
                    <td className="py-2 px-4 border">{item.nim}</td>
                    <td className="py-2 px-4 border">{item.fakultas}</td>
                    <td className="py-2 px-4 border">{item.whatsapp}</td>
                    <td className="py-2 px-4 border">{item.alasanBergabung}</td>

                    {/* Tombol Hapus */}
                    <td className="py-2 px-4 border">
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        className="text-black px-3 py-1 rounded"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
