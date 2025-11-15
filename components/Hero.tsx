
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-white text-center">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://picsum.photos/seed/party/1920/1080')" }}></div>
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10 p-6">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4 drop-shadow-lg">
          Vendor Balon Terbaik di Indonesia
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 drop-shadow-md">
          Alfa Balon: Supplier balon pesta, dekorasi acara, dan balon custom terpercaya untuk memeriahkan setiap momen Anda.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#layanan"
            className="bg-red-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-red-700 transition-transform transform hover:scale-105"
          >
            Lihat Layanan Kami
          </a>
          <a
            href="#galeri"
            className="bg-white text-red-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-200 transition-transform transform hover:scale-105"
          >
            Galeri Proyek
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
