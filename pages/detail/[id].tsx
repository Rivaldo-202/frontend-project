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
      console.error("Error fetching:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" />
        <p className="mt-3">Loading...</p>
      </div>
    );
  }

  if (!id) return null;

  // ======================================================================
  // UNTAR CUP
  // ======================================================================
  if (id === "1") {
    return (
      <div className="container py-5">
        <h1 className="display-5 fw-bold mb-4">UNTAR CUP</h1>

        <div className="row g-4 align-items-start">

          <div className="col-md-4">
            <img src="/images/untar-cup-1.jpg" className="img-fluid rounded shadow mb-3" />
          </div>

          <div className="col-md-8">
            <p className="lead">
              Untar Cup adalah ajang kejuaraan bulu tangkis internal yang
              diselenggarakan oleh UKM Liga Bulu Tangkis Universitas Tarumanagara.
            </p>

            <p>
              Event ini dibagi menjadi beberapa kategori seperti tunggal putra,
              tunggal putri, ganda putra, ganda putri, dan campuran.
            </p>

            <p>
              Selain pertandingan, acara ini juga mempererat kebersamaan antar anggota
              dan menciptakan suasana kompetitif yang seru.
            </p>

            <p>
              Secara keseluruhan, Untar Cup adalah bentuk semangat olahraga dan
              persahabatan di Universitas Tarumanagara.
            </p>

            <Link href="/kegiatan" className="btn btn-dark mt-3">
              Kembali ke Kegiatan
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // ======================================================================
  // GOES TO SCHOOL
  // ======================================================================
  if (id === "2") {
    return (
      <div className="container py-5">
        <h1 className="display-5 fw-bold mb-4">Goes To School</h1>

        <img
          src="/images/GTS1.jpg"
          className="img-fluid rounded shadow mb-4"
        />
        <p className="mt-4">
          Program Goes To School adalah kegiatan penyuluhan dan mini-turnamen 
          yang diadakan untuk sekolah-sekolah sebagai kontribusi UKM LBUT dalam 
          memperkenalkan olahraga bulu tangkis.
        </p>

        <Link href="/kegiatan" className="btn btn-dark mt-3">
          Kembali ke Kegiatan
        </Link>
      </div>
    );
  }

  // ======================================================================
  // LATIHAN MINGGUAN
  // ======================================================================
  if (id === "3") {
    return (
      <div className="container py-5">
        <h1 className="display-5 fw-bold mb-4">Latihan Mingguan</h1>

        <img
          src="/images/latihanmingguan.jpg"
          className="img-fluid rounded shadow mb-4"
        />

        <p className="lead">
          Latihan rutin UKM LBUT dilaksanakan setiap Rabu & Sabtu di GOR Kampus 1
          untuk meningkatkan skill anggota dan mempererat kebersamaan.
        </p>

        <Link href="/kegiatan" className="btn btn-dark mt-3">
          Kembali ke Kegiatan
        </Link>
      </div>
    );
  }

  // ======================================================================
  // SPARING
  // ======================================================================
  if (id === "4") {
    return (
      <div className="container py-5">
        <h1 className="display-5 fw-bold mb-4">Sparing</h1>

        <img
          src="/images/sparing.jpg"
          className="img-fluid rounded shadow mb-4"
        />

        <p className="lead">
          Sparing diadakan secara berkala sebagai ajang uji kemampuan anggota
          dengan tim luar maupun internal. Kegiatan ini melatih mental dan meningkatkan
          pengalaman bertanding.
        </p>

        <Link href="/kegiatan" className="btn btn-dark mt-3">
          Kembali ke Kegiatan
        </Link>
      </div>
    );
  }

  
  if (!activity) {
    return (
      <div className="container py-5 text-center">
        <h3>Kegiatan tidak ditemukan</h3>
        <Link href="/kegiatan" className="btn btn-primary mt-3">
          Kembali ke Kegiatan
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <button onClick={() => router.back()} className="btn btn-link p-0 mb-3">
        ← Kembali
      </button>

      <div className="card shadow-sm mb-4">
        <img
          src={activity.image}
          className="card-img-top"
          alt={activity.title}
          style={{ maxHeight: "400px", objectFit: "cover" }}
        />

        <div className="card-body">
          <h2 className="fw-bold">{activity.title}</h2>
          <p className="text-muted">{activity.description}</p>
          <p>{activity.content}</p>
        </div>
      </div>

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

      <h4 className="fw-bold mb-3">Kegiatan Lainnya</h4>

      <div className="row">
        {relatedActivities.map(item => (
          <div className="col-md-4 mb-3" key={item._id}>
            <div className="card h-100 shadow-sm">
              <img
                src={item.image}
                className="card-img-top"
                style={{ height: "180px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h5 className="card-title">{item.title}</h5>
                <p className="text-muted small">{item.description}</p>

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
