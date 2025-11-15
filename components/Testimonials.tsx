
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Apa Kata Klien Kami?
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Kepuasan klien adalah bukti komitmen kami sebagai vendor balon acara pilihan.
        </p>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-left relative">
              <div className="absolute top-0 left-8 -mt-5 text-red-200">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 32 32"><path d="M9.333 22.667h-6.667v-8.333h6.667v8.333zM29.333 22.667h-6.667v-8.333h6.667v8.333zM28 6.667c-1.833 0-3.333 1.5-3.333 3.333v2.333c-3.467 0-6.133 2.233-7.333 5.333h4.333v8.333h-10v-8.333c0-4.6 3.733-8.333 8.333-8.333h1.333v-1c0-1.833 1.5-3.333 3.333-3.333h3.333v-3.333h-3.333z"></path></svg>
              </div>
              <p className="text-gray-600 italic mb-6 mt-4">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <div>
                  <p className="font-bold text-gray-800">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
