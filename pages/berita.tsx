import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getNews } from '../frontend/services/api';

interface NewsItem {
  _id: string;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  author: string;
  publishedAt: string;
}

const dummyNews: NewsItem[] = [
  {
    _id: '1',
    title: 'LBUT Menjuarai Turnamen Antar-Kampus',
    content: 'Tim LBUT berhasil menunjukkan performa terbaiknya pada turnamen antar kampus yang diselenggarakan bulan lalu. Para atlet menunjukkan teknik dan mental kompetitif yang kuat, sehingga membawa pulang piala juara umum.',
    excerpt: 'Tim LBUT berhasil menunjukkan performa terbaiknya pada turnamen antar kampus yang diselenggarakan bulan lalu.',
    image: 'images/juara-3.jpg',
    author: 'Admin LBUT',
    publishedAt: '2025-07-12'
  },
  {
    _id: '2',
    title: 'Latihan Intensif Menjelang UNTAR CUP',
    content: 'Pada minggu-minggu menjelang UNTAR CUP, tim inti mengikuti program latihan intensif yang dirancang untuk meningkatkan kecepatan dan ketahanan fisik.',
    excerpt: 'Pada minggu-minggu menjelang UNTAR CUP, tim inti mengikuti program latihan intensif yang dirancang untuk meningkatkan kecepatan dan ketahanan fisik.',
    image: 'images/latihanintensif-2.jpg',
    author: 'Pelatih',
    publishedAt: '2025-07-02'
  },
];

export default function Berita() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await getNews();
      console.log('News data:', response.data.data);
      
      if (response.data.data && response.data.data.length > 0) {
        setNews(response.data.data);
      } else {
        console.warn('No data from API, using dummy data');
        setNews(dummyNews);
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      console.warn('API error, using dummy data');
      setNews(dummyNews);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <div>
      {/* Header */}
      <div style={{ backgroundColor: '#6366F1', color: 'white', padding: '4rem 0' }}>
        <div className="container-fluid" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <h1 className="display-4 fw-bold mb-3">Berita & Pengumuman</h1>
          <p className="fs-5">Update kegiatan, prestasi, dan pengumuman penting LBUT.</p>
        </div>
      </div>

      {/* Content */}
      <div className="container-fluid" style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="row">
            {/* Main Content - Berita */}
            <div className="col-lg-8">
              {news.map((item) => (
                <div 
                  key={item._id} 
                  className="mb-4 p-4" 
                  style={{ 
                    border: '2px solid black',
                    backgroundColor: 'white'
                  }}
                >
                  {/* Gambar Berita */}
                  {item.image && (
                    <img 
                      src={item.image} 
                      alt={item.title}
                      style={{ 
                        width: '100%', 
                        height: '450px', 
                        objectFit: 'cover',
                        marginBottom: '1.5rem'
                      }}
                    />
                  )}

                  {/* Judul */}
                  <h3 className="fw-bold mb-2" style={{ fontSize: '1.5rem' }}>
                    {item.title}
                  </h3>

                  {/* Tanggal & Author */}
                  <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
                    {formatDate(item.publishedAt)} — oleh {item.author}
                  </p>

                  {/* Excerpt */}
                  <p className="mb-3" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                    {item.excerpt || item.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Sidebar - Berita Terbaru */}
            <div className="col-lg-4">
              <div 
                className="p-4 mb-4" 
                style={{ 
                  backgroundColor: '#D1D5DB',
                  border: '2px solid black'
                }}
              >
                <h4 className="fw-bold mb-4">Berita Terbaru</h4>
                <ul className="list-unstyled">
                  {news.slice(0, 3).map((item) => (
                    <li key={item._id} className="mb-3">
                      <Link 
                        href={`/berita-detail/${item._id}`}
                        className="text-decoration-none text-dark fw-bold"
                        style={{ fontSize: '0.95rem' }}
                      >
                        • {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>

                <h5 className="fw-bold mt-5 mb-3">Ikuti Kami:</h5>
                <p className="mb-2" style={{ fontSize: '0.95rem' }}>@lbutarumanagara</p>
                <p className="mb-0" style={{ fontSize: '0.95rem' }}>
                  <strong>Kontak:</strong> lbutarumanagara@untar.ac.id
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}