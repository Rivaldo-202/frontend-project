import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { getActivityById, getActivities } from '../../frontend/services/api';


interface Activity {
  _id: string;
  title: string;
  description: string;
  content: string;
  image: string;
  location: string;
  schedule?: string;
}

export default function DetailActivity() {
  const router = useRouter();
  const { id } = router.query;

  const [activity, setActivity] = useState<Activity | null>(null);
  const [relatedActivities, setRelatedActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchActivity();
  }, [id]);

  const fetchActivity = async () => {
    try {
      const [activityRes, allActivitiesRes] = await Promise.all([
        getActivityById(id as string),
        getActivities()
      ]);

      setActivity(activityRes.data.data);
      setRelatedActivities(
        allActivitiesRes.data.data
          .filter((a: Activity) => a._id !== id)
          .slice(0, 3)
      );
    } catch (error) {
      console.error('Error fetching activity:', error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Loading State
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" />
        <p className="mt-3">Loading...</p>
      </div>
    );
  }

  if (!id) return null;

  const containerStyle = "max-w-6xl mx-auto px-6 py-10";
  const titleStyle = "text-4xl font-extrabold mb-6";
  const paragraphStyle = "text-lg leading-relaxed mb-4";
  const imageStyle = "w-full h-72 object-cover rounded-lg shadow";

  // =====================
  // 1. UNTAR CUP (ID = 1)
  // =====================
 if (id === "1") {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-extrabold mb-8">UNTAR CUP</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

        {/* GAMBAR */}
        <div className="flex flex-col gap-6">
          <img
            src="/images/untar-cup-1.jpg"
            className="max-w-xs h-56 object-cover rounded-lg shadow"
          />
          <img
            src="/images/untar-cup-2.jpg"
            className="max-w-xs h-56 object-cover rounded-lg shadow"
          />
        </div>

        <div>
          <p className="text-lg leading-relaxed mb-4">
            Untar Cup adalah sebuah ajang kejuaraan bulu tangkis internal yang
            diselenggarakan oleh UKM Liga Bulu Tangkis Universitas Tarumanagara.
            Event ini menjadi wadah bagi mahasiswa Untar untuk menunjukkan
            kemampuan, sportivitas, dan semangat kompetisi dalam suasana yang
            seru dan meriah.
          </p>

          <p className="text-lg leading-relaxed mb-4">
            Turnamen ini biasanya dibagi ke dalam beberapa kategori seperti
            tunggal putra, tunggal putri, ganda putra, ganda putri, dan ganda
            campuran. Peserta bertanding mulai dari babak penyisihan hingga
            babak final.
          </p>

          <p className="text-lg leading-relaxed mb-4">
            Selain pertandingan, Untar Cup menjadi ajang kebersamaan antar
            anggota UKM dan mahasiswa Untar. Suasana kompetitif sering
            dibarengi dukungan teman-teman sehingga kegiatan semakin seru.
          </p>

          <p className="text-lg leading-relaxed">
            Secara keseluruhan, Untar Cup adalah bentuk nyata semangat olahraga,
            persahabatan, dan kebanggaan sebagai bagian dari keluarga besar
            Universitas Tarumanagara.
          </p>
        </div>

        <Link href="/kegiatan">
          <button className="mt-6 px-5 py-2 text-black rounded-lg">
            Kembali ke Kegiatan
          </button>
        </Link>
      </div>
    </div>
  );
}
  // ============================
  // 2. GOES TO SCHOOL (ID = 2)
  // ============================
  if (id === "2") {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-4xl font-bold mb-6">Goes To School</h1>

          <img
            src="/images/GTS1.jpg"
            className="max-w-xs h-56 object-cover rounded-lg shadow"
          />
          <img
            src="/images/GTS2.jpg"
            className="max-w-xs h-56 object-cover rounded-lg shadow"
          />

        <p className="text-lg leading-relaxed">
          Program Goes To School adalah kegiatan penyuluhan dan mini-turnamen 
          yang diadakan untuk sekolah-sekolah sebagai bentuk kontribusi UKM LBUT 
          dalam memperkenalkan bulu tangkis dan membangun relasi.
        </p>

        <Link href="/kegiatan">
          <button className="mt-6 px-5 py-2 text-black rounded-lg">
            Kembali ke Kegiatan
          </button>
        </Link>
      </div>
    );
  }

  // ===============================
  // 3. LATIHAN MINGGUAN (ID = 3)
  // ===============================
  if (id === "3") {
    return (
      <div className="p-10 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Latihan Mingguan</h1>

        <img
          src="/images/latihanmingguan.jpg"
          className="w-full rounded-lg shadow mb-6"
          alt="Latihan Mingguan"
        />

        <p className="text-lg leading-relaxed">
          Latihan rutin UKM LBUT dilaksanakan setiap Rabu & Sabtu di GOR Kampus 1 
          dengan tujuan meningkatkan skill anggota dan mempererat kebersamaan.
        </p>

        <Link href="/kegiatan">
          <button className="mt-6 px-5 py-2 text-black rounded-lg">
            Kembali ke Kegiatan
          </button>
        </Link>
      </div>
    );
  }

  // =====================
  // 4. SPARING (ID = 4)
  // =====================
  if (id === "4") {
    return (
      <div className="p-10 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Sparing</h1>

        <img
          src="/images/sparing.jpg"
          className="w-full rounded-lg shadow mb-6"
          alt="Sparing"
        />

        <p className="text-lg leading-relaxed">
          Sparing diadakan secara berkala sebagai ajang uji kemampuan anggota 
          dengan tim luar maupun internal. Kegiatan ini bertujuan melatih mental 
          bertanding dan meningkatkan pengalaman kompetitif.
        </p>

        <Link href="/kegiatan">
          <button className="mt-6 px-5 py-2 text-black rounded-lg">
            Kembali ke Kegiatan
          </button>
        </Link>
      </div>
    );
  }

  // 🔹 Jika data tidak ditemukan
  if (!activity) {
    return (
      <div className="container py-5 text-center">
        <h3>Kegiatan tidak ditemukan</h3>
        <Link href="/activities" className="btn btn-primary mt-3">
          Kembali ke Kegiatan
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-4">

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="btn btn-link text-decoration-none mb-3 p-0"
      >
        ← Kembali
      </button>

      {/* Header Activity */}
      <div className="card shadow-sm mb-4">
        <img
          src={activity.image}
          className="card-img-top"
          alt={activity.title}
          style={{ maxHeight: "400px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h2 className="card-title">{activity.title}</h2>
          <p className="card-text">{activity.description}</p>
          <p>{activity.content}</p>
        </div>
      </div>

      {/* Informasi Tambahan */}
      <div className="card mb-4">
        <div className="card-header fw-bold">Informasi Tambahan</div>
        <div className="card-body">
          <p><strong>Lokasi:</strong> {activity.location}</p>
          {activity.schedule && (
            <p><strong>Jadwal:</strong> {activity.schedule}</p>
          )}
          <p><strong>Kontak:</strong> @lbutarumanagara</p>
        </div>
      </div>

      {/* Related Activities */}
      <h4 className="fw-bold mb-3">Kegiatan Lainnya</h4>
      <div className="row">
        {relatedActivities.map(item => (
          <div className="col-md-4 mb-3" key={item._id}>
            <div className="card h-100 shadow-sm">
              <img
                src={item.image}
                className="card-img-top"
                style={{ height: "180px", objectFit: "cover" }}
                alt={item.title}
              />
              <div className="card-body">
                <h5 className="card-title">{item.title}</h5>
                <p className="card-text text-muted small">
                  {item.description}
                </p>
                <Link
                  href={`/activities/${item._id}`}
                  className="btn btn-primary btn-sm"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Join */}
      <div className="card bg-primary text-white mt-5 p-4 text-center">
        <h4 className="fw-bold">Tertarik Bergabung?</h4>
        <p>Daftar sekarang dan jadilah bagian dari UKM LBUT!</p>
        <Link href="/register" className="btn btn-light">
          Daftar Sekarang
        </Link>
      </div>
    </div>
  );
}
