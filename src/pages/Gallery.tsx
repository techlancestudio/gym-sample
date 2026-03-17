import React, { useState } from 'react';
import { X } from 'lucide-react';
import { transformations } from '../data/mockData';

const Gallery: React.FC = () => {
  const [selectedTransformation, setSelectedTransformation] = useState<string | null>(null);

  const gymImages = [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop'
  ];

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              Transformation <span className="text-red-600">Gallery</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Witness the incredible transformations of our members. Their success stories inspire us every day.
            </p>
          </div>
        </div>
      </section>

      {/* Transformations */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Before & After Transformations
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {transformations.map((transformation) => (
              <div
                key={transformation.id}
                className="group bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-red-600 transition-all cursor-pointer"
                onClick={() => setSelectedTransformation(transformation.id)}
              >
                <div className="grid grid-cols-2 gap-1">
                  {/* Before */}
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={transformation.before}
                      alt="Before"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-black/70 text-white px-3 py-1 rounded-full text-sm font-bold">
                        BEFORE
                      </span>
                    </div>
                  </div>
                  {/* After */}
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={transformation.after}
                      alt="After"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                        AFTER
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{transformation.name}</h3>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">{transformation.duration}</span>
                    <span className="text-red-600 font-medium">{transformation.program}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gym Photos */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Our Facilities
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {gymImages.map((image, index) => (
              <div
                key={index}
                className="relative h-64 overflow-hidden rounded-lg group cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Gym facility ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for transformation details */}
      {selectedTransformation && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedTransformation(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedTransformation(null)}
              className="absolute -top-12 right-0 text-white hover:text-red-600 transition-colors"
            >
              <X className="h-8 w-8" />
            </button>
            {transformations
              .filter((t) => t.id === selectedTransformation)
              .map((transformation) => (
                <div key={transformation.id} className="bg-gray-900 rounded-lg overflow-hidden">
                  <div className="grid md:grid-cols-2 gap-1">
                    <div className="relative">
                      <img
                        src={transformation.before}
                        alt="Before"
                        className="w-full h-96 object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-black/70 text-white px-4 py-2 rounded-full text-sm font-bold">
                          BEFORE
                        </span>
                      </div>
                    </div>
                    <div className="relative">
                      <img
                        src={transformation.after}
                        alt="After"
                        className="w-full h-96 object-cover"
                      />
                      <div className="absolute top-4 right-4">
                        <span className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                          AFTER
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-white mb-4">{transformation.name}</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Duration</p>
                        <p className="text-white font-bold">{transformation.duration}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Program</p>
                        <p className="text-red-600 font-bold">{transformation.program}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Transformation?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join Iron Temple today and become our next success story.
          </p>
          <button className="px-8 py-4 bg-red-600 text-white text-lg font-bold rounded-md hover:bg-red-700 transition-colors">
            Start Your Journey
          </button>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
