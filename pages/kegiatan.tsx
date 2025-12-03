import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getActivities } from '../frontend/services/api';

interface Activity {
  _id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

const dummyActivities: Activity[] = [
  {
    _id: '1',
    title: 'UNTAR CUP',
    description: 'Turnamen Tahunan Tingkat Universitas',
    image: 'images/ucbg.jpg',
    category: 'turnamen'
  },
  {
    _id: '2',
    title: 'Goes To School',
    description: 'Turnamen Tahunan Tingkat Sekolah',
    image: 'images/gtsbg.jpg',
    category: 'turnamen'
  },
  {
    _id: '3',
    title: 'Latihan Mingguan',
    description: 'Latihan rutin setiap Rabu & Sabtu di GOR Kampus 1.',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&h=400&fit=crop',
    category: 'latihan'
  },
  {
    _id: '4',
    title: 'Sparing',
    description: 'Pertandingan persahabatan untuk meningkatkan pengalaman bertanding.',
    image: 'images/sparingbg.jpg',
    category: 'latihan'
  }
];

export default function Kegiatan() {
  const [allActivities, setAllActivities] = useState<Activity[]>([]);
  const [filteredActivities, setFilteredActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchActivities();
  }, []);

  useEffect(() => {
    filterActivities();
  }, [selectedCategory, allActivities]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const response = await getActivities(''); // Ambil semua data
      console.log('Activities data:', response.data.data);
      
      // JIKA DATA KOSONG, GUNAKAN DUMMY DATA
      if (response.data.data && response.data.data.length > 0) {
        setAllActivities(response.data.data);
      } else {
        console.warn('No data from API, using dummy data');
        setAllActivities(dummyActivities);
      }
    } catch (error) {
      console.error('Error fetching activities:', error);
      console.warn('API error, using dummy data');
      setAllActivities(dummyActivities);
    } finally {
      setLoading(false);
    }
  };

  const filterActivities = () => {
    if (selectedCategory === '') {
      // Tampilkan semua
      setFilteredActivities(allActivities);
    } else {
      // Filter berdasarkan kategori
      const filtered = allActivities.filter(
        activity => activity.category.toLowerCase() === selectedCategory.toLowerCase()
      );
      setFilteredActivities(filtered);
    }
  };

  return (
    <div>
      <div style={{ backgroundColor: '#6366F1', color: 'white', padding: '3rem 0' }}>
        <div className="container-fluid" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <h1 className="display-5 fw-bold mb-2">Kegiatan Kami</h1>
          <p className="fs-5">Program latihan, turnamen, dan sparring yang rutin kami jalankan.</p>
        </div>
      </div>

      <div className="container-fluid" style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
        <div className="mb-4 d-flex gap-2">
          <button 
            className="btn px-4 py-2"
            style={{ 
              backgroundColor: selectedCategory === '' ? '#FDE047' : '#E5E7EB',
              color: 'black',
              border: '2px solid black',
              fontWeight: 'bold',
              boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)',
              borderRadius: '8px'
            }}
            onClick={() => setSelectedCategory('')}
          >
            Semua
          </button>
          <button 
            className="btn px-4 py-2"
            style={{ 
              backgroundColor: selectedCategory === 'turnamen' ? '#FDE047' : '#E5E7EB',
              color: 'black',
              border: '2px solid black',
              fontWeight: 'bold',
              boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)',
              borderRadius: '8px'
            }}
            onClick={() => setSelectedCategory('turnamen')}
          >
            Turnamen
          </button>
          <button 
            className="btn px-4 py-2"
            style={{ 
              backgroundColor: selectedCategory === 'latihan' ? '#FDE047' : '#E5E7EB',
              color: 'black',
              border: '2px solid black',
              fontWeight: 'bold',
              boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)',
              borderRadius: '8px'
            }}
            onClick={() => setSelectedCategory('latihan')}
          >
            Latihan
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : filteredActivities.length === 0 ? (
          <div className="text-center py-5">
            <p className="text-muted">Tidak ada kegiatan tersedia untuk kategori ini.</p>
          </div>
        ) : (
          <div className="row g-4">
            {filteredActivities.map((activity, index) => (
              <div key={activity._id} className="col-md-6 col-lg-3">
                <div 
                  className="position-relative"
                  style={{ 
                    border: '2px solid black',
                    backgroundColor: 'white',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Gambar Thumbnail - Tampil normal */}
                  {activity.image && hoveredIndex !== index && (
                    <div style={{ width: '100%', height: '180px', overflow: 'hidden' }}>
                      <img
                        src={activity.image}
                        alt={activity.title}
                        style={{ 
                          width: '100%', 
                          height: '100%', 
                          objectFit: 'cover' 
                        }}
                      />
                    </div>
                  )}

                  {/* Gambar Full saat hover */}
                  {hoveredIndex === index && activity.image && (
                    <div 
                      className="position-absolute top-0 start-0 w-100 h-100"
                      style={{ zIndex: 10 }}
                    >
                      <img
                        src={activity.image}
                        alt={activity.title}
                        className="w-100 h-100"
                        style={{ objectFit: 'cover' }}
                      />
                      <div 
                        className="position-absolute top-0 start-0 w-100 h-100"
                        style={{ 
                          background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 100%)' 
                        }}
                      ></div>
                    </div>
                  )}

                  {/* Content */}
                  <div 
                    className="p-3 d-flex flex-column justify-content-between flex-grow-1 position-relative"
                    style={{ zIndex: 20, minHeight: '140px' }}
                  >
                    <div>
                      <h5 
                        className="fw-bold mb-2"
                        style={{ 
                          color: hoveredIndex === index ? 'white' : 'black',
                          fontSize: '1.1rem'
                        }}
                      >
                        {activity.title}
                      </h5>
                      <p 
                        style={{ 
                          color: hoveredIndex === index ? '#E5E7EB' : '#4B5563',
                          fontSize: '0.85rem',
                          marginBottom: '1rem'
                        }}
                      >
                        {activity.description}
                      </p>
                    </div>
                    <Link 
                      href={`/detail/${activity._id}`}
                      className="btn text-dark fw-bold align-self-start"
                      style={{ 
                        backgroundColor: '#FDE047',
                        border: '2px solid black',
                        fontSize: '0.85rem',
                        padding: '0.4rem 1.2rem'
                      }}
                    >
                      Lihat Detail
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}