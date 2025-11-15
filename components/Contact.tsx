
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="kontak" className="py-20 bg-red-600 text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Hubungi Vendor Balon Terbaik Indonesia Sekarang!
        </h2>
        <p className="max-w-2xl mx-auto mb-8">
          Siap mendiskusikan kebutuhan <strong>dekorasi balon acara</strong> atau <strong>balon custom</strong> Anda? Hubungi tim kami untuk konsultasi gratis dan penawaran terbaik.
        </p>
        <a 
          href="https://wa.me/6281234567890?text=Halo%20Alfa%20Balon,%20saya%20tertarik%20dengan%20layanan%20Anda."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-red-600 font-bold py-4 px-10 rounded-full text-lg hover:bg-gray-200 transition-transform transform hover:scale-105 inline-block"
        >
          Konsultasi via WhatsApp
        </a>
        <div className="mt-12 text-center">
            <p className="text-lg">Atau hubungi kami melalui:</p>
            <p className="font-bold text-xl mt-2">Email: info@alfabalon.com</p>
            <p className="font-bold text-xl">Telepon: (021) 123-4567</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
