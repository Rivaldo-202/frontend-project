import { useEffect, useState } from 'react';

interface Activity {
  _id: string;
  title: string;
  description: string;
  fullDescription?: string;
  image: string;
  images?: string[];
  category: string;
}

// DATA DUMMY untuk detail
const dummyActivityDetail: { [key: string]: Activity } = {
  '1': {
    _id: '1',
    title: 'UNTAR CUP',
    description: 'Turnamen Tahunan Tingkat Universitas',
    fullDescription: `Untar Cup adalah sebuah ajang kejuaraan bulu tangkis internal yang diselenggarakan oleh UKM Liga Bulu Tangkis Universitas Tarumanagara. Event ini menjadi wadah bagi mahasiswa Untar dari berbagai fakultas untuk menunjukkan kemampuan, sportivitas, dan semangat kompetisi dalam suasana yang seru dan meriah.

Turnamen ini biasanya dibagi ke dalam beberapa kategori, seperti tunggal putra, tunggal putri, ganda putra, ganda putri, dan ganda campuran. Setiap peserta akan bertanding melalui sistem pertandingan yang sudah ditentukan—mulai dari penyisihan, semifinal, hingga babak final—demi memperebutkan gelar juara.

Selain sekadar pertandingan, Untar Cup juga menjadi momen kebersamaan antaranggota UKM dan mahasiswa Untar secara umum. Acara ini sering dibarengi dengan sorak teman-teman, atmosfer kompetitif yang menyenangkan, serta kesempatan bagi pemain baru maupun senior untuk saling mengenal dan menunjukkan bakatnya.

Secara keseluruhan, Untar Cup adalah bentuk nyata dari semangat olahraga, persahabatan, dan kebanggaan sebagai bagian dari keluarga besar Universitas Tarumanagara.`,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1593766827228-8737b4534aa6?w=600&h=400&fit=crop'
    ],
    category: 'turnamen'
  },
  '2': {
    _id: '2',
    title: 'Goes To School',
    description: 'Turnamen Tahunan Tingkat Sekolah',
    fullDescription: `Goes To School adalah program turnamen bulutangkis tingkat sekolah yang diselenggarakan oleh UKM LBUT. Program ini bertujuan untuk memperkenalkan olahraga bulutangkis kepada siswa-siswi sekolah menengah dan membangun sportivitas sejak dini.

Program ini menghadirkan kompetisi yang fair dan edukatif bagi para pelajar. Dengan mengadakan turnamen di lingkungan sekolah, kami berharap dapat menumbuhkan minat generasi muda terhadap olahraga bulutangkis.

Setiap tahunnya, Goes To School berhasil menarik ratusan peserta dari berbagai sekolah. Acara ini tidak hanya tentang kompetisi, tetapi juga tentang membangun karakter, disiplin, dan semangat sportivitas sejak usia muda.`,
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1593766827228-8737b4534aa6?w=600&h=400&fit=crop'
    ],
    category: 'turnamen'
  }
};

export default function DetailKegiatan() {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentId, setCurrentId] = useState('1');

  useEffect(() => {
    fetchActivityDetail();
  }, [currentId]);

  const fetchActivityDetail = async () => {
    try {
      setLoading(true);
      const activityData = dummyActivityDetail[currentId];
      setActivity(activityData || null);
    } catch (error) {
      console.error('Error fetching activity detail:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{ fontSize: '1.2rem', color: '#3b4ba1' }}>Loading...</div>
      </div>
    );
  }

  if (!activity) {
    return (
      <div style={{ padding: '3rem 2rem', textAlign: 'center' }}>
        <h2>Kegiatan tidak ditemukan</h2>
        <button 
          onClick={() => setCurrentId('1')}
          style={{
            marginTop: '1rem',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#3b4ba1',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Kembali ke Kegiatan
        </button>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa' }}>
      {/* Navbar */}
      <nav style={{
        backgroundColor: '#3b4ba1',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            backgroundColor: 'white',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            🏸
          </div>
          <span style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>
            UKM LBUT
          </span>
        </div>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Beranda</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Kegiatan</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Berita</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Tentang Kami</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Kontak</a>
          <button style={{
            backgroundColor: '#ffd700',
            color: 'black',
            border: 'none',
            padding: '0.5rem 1.5rem',
            borderRadius: '4px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}>
            Gabung sekarang
          </button>
        </div>
      </nav>

      {/* Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '3rem 2rem',
        backgroundColor: 'white',
        minHeight: '80vh'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 2fr',
          gap: '3rem'
        }}>
          {/* Images Section */}
          <div>
            {activity.images && activity.images.map((img, index) => (
              <div key={index} style={{ marginBottom: '1.5rem' }}>
                <img
                  src={img}
                  alt={`${activity.title} ${index + 1}`}
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                />
              </div>
            ))}
          </div>

          {/* Description Section */}
          <div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              marginBottom: '2rem',
              color: '#1a1a1a'
            }}>
              {activity.title}
            </h1>

            <div style={{
              lineHeight: '1.8',
              fontSize: '1.05rem',
              textAlign: 'justify',
              color: '#333'
            }}>
              {activity.fullDescription ? (
                activity.fullDescription.split('\n\n').map((paragraph, index) => (
                  <p key={index} style={{ marginBottom: '1.5rem' }}>
                    {paragraph}
                  </p>
                ))
              ) : (
                <p>{activity.description}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#3b4ba1',
        color: 'white',
        padding: '1.5rem 2rem',
        marginTop: 'auto'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>© 2025 UKM LBUT Universitas Tarumanagara</div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <span>@lbutarumanagara</span>
            <span>Kontak</span>
          </div>
        </div>
      </footer>
    </div>
  );
}