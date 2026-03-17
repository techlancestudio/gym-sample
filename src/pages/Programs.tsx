import React from 'react';
import { Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { programs } from '../data/mockData';

const Programs: React.FC = () => {
  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              Our <span className="text-red-600">Programs</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover the perfect program to match your fitness goals and lifestyle. 
              Each program is designed by expert trainers to deliver maximum results.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div
                key={program.id}
                className="group bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-red-600 transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/20"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                  
                  {/* Difficulty Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
                      {program.difficulty}
                    </span>
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">{program.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-300 mb-6 line-clamp-3">{program.description}</p>
                  
                  {/* Info */}
                  <div className="flex items-center justify-between mb-6 text-sm">
                    <div className="flex items-center text-gray-400">
                      <Clock className="h-4 w-4 mr-2 text-red-600" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="flex items-center text-gray-400">
                      <TrendingUp className="h-4 w-4 mr-2 text-red-600" />
                      <span>{program.trainer}</span>
                    </div>
                  </div>

                  {/* Button */}
                  <button className="w-full py-3 bg-red-600 text-white font-bold rounded-md hover:bg-red-700 transition-colors flex items-center justify-center group">
                    Join Program
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Not Sure Which Program is Right for You?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Book a free consultation with one of our expert trainers to find the perfect fit.
          </p>
          <button className="px-8 py-4 bg-red-600 text-white text-lg font-bold rounded-md hover:bg-red-700 transition-colors">
            Book Free Consultation
          </button>
        </div>
      </section>
    </div>
  );
};

export default Programs;
