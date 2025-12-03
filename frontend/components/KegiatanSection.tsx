import React from 'react';

const KegiatanSection = () => {
  const kegiatan = [
    {
      title: "Untar Cup",
      description: "Turnamen Tahunan Tingkat Universitas",
      image: "/images/untarcup.jpeg"
    },
    {
      title: "Sparing Dengan Kampus Lain",
      description: "Membangun pertemanan untuk menambah ilmu pengetahuan",
      image: "/images/sparing.jpg"
    },
    {
      title: "Latihan Mingguan",
      description: "Latihan rutin setiap Senin & Kamis di GOR Kampus 1 & 2",
      image: "/images/latihanmingguan.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="py-16 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl font-bold mb-12 text-gray-800"></h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {kegiatan.map((item, index) => (
        <div key={index} className="bg-gray-100 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
          <img src={item.image} alt={item.title} className="w-full h-32 object-cover" /> {/* ← h-32 = kecil */}
          <div className="p-4">
            <h3 className="font-bold text-lg mb-2 text-gray-800">{item.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{item.description}</p>
          </div>
        </div>
      ))}
      </div>
    </div>
  </section>
  </div>
  );
};

export default KegiatanSection;
