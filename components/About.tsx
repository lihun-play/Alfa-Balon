
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="tentang" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="wow animate__animated animate__fadeInLeft">
            <img 
              src="https://picsum.photos/seed/team/600/500" 
              alt="Tim Alfa Balon sedang menyiapkan dekorasi balon acara" 
              className="rounded-lg shadow-2xl w-full"
            />
          </div>
          <div className="wow animate__animated animate__fadeInRight">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Alfa Balon: <span className="text-red-600">Vendor & Supplier Balon Pilihan Anda</span>
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Sebagai <strong>vendor balon terbaik di Indonesia</strong>, Alfa Balon telah menjadi <strong>supplier balon pesta</strong> dan partner <strong>dekorasi balon acara</strong> yang andal selama lebih dari satu dekade. Kami berkomitmen untuk menyediakan produk dan layanan berkualitas tinggi untuk menyukseskan acara Anda.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <p><strong className="font-semibold text-gray-700">Kualitas Terbaik:</strong> Kami hanya menggunakan balon berkualitas premium yang tahan lama dan aman.</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <p><strong className="font-semibold text-gray-700">Desain Kreatif:</strong> Tim ahli kami siap mewujudkan konsep balon custom impian Anda, dari yang simpel hingga yang paling spektakuler.</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <p><strong className="font-semibold text-gray-700">Pelayanan Profesional:</strong> Kami berkomitmen pada ketepatan waktu, pengerjaan yang rapi, dan kepuasan pelanggan.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
