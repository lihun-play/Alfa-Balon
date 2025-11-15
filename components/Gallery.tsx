import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {

  const generateSrcSet = (seed: string) => {
    const baseUrl = `https://picsum.photos/seed/${seed}`;
    const sizes = [400, 600, 800, 1200]; // Different widths for srcset
    const aspectRatio = 3/2;
    return sizes.map(size => `${baseUrl}/${size}/${Math.round(size / aspectRatio)} ${size}w`).join(', ');
  };
  
  const defaultSrc = (seed: string) => `https://picsum.photos/seed/${seed}/600/400`;

  return (
    <section id="galeri" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Portofolio Dekorasi Balon Kami
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Inspirasi dari proyek-proyek yang telah kami kerjakan. Bukti nyata kualitas kami sebagai vendor balon terbaik di Indonesia.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg aspect-[3/2] bg-gray-200">
              <img 
                src={defaultSrc(image.seed)}
                srcSet={generateSrcSet(image.seed)}
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                alt={image.alt} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
                decoding="async"
                width="600"
                height="400"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 flex items-end">
                <p className="text-white p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-left text-sm">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;