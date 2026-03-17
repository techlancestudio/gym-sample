import React from 'react';
import { Instagram, Calendar } from 'lucide-react';
import { trainers } from '../data/mockData';

const Trainers: React.FC = () => {
  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              Meet Our <span className="text-red-600">Expert Trainers</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our certified trainers are passionate about helping you achieve your fitness goals. 
              Each brings unique expertise and dedication to your success.
            </p>
          </div>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer) => (
              <div
                key={trainer.id}
                className="group bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-red-600 transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/20"
              >
                {/* Photo */}
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={trainer.photo}
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  
                  {/* Social Link */}
                  <a
                    href={`https://instagram.com/${trainer.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 p-3 bg-black/50 backdrop-blur-sm rounded-full hover:bg-red-600 transition-colors"
                  >
                    <Instagram className="h-5 w-5 text-white" />
                  </a>

                  {/* Name Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">{trainer.name}</h3>
                    <p className="text-red-600 font-medium">{trainer.specialty}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <p className="text-sm text-gray-400 mb-1">Experience</p>
                    <p className="text-white font-medium">{trainer.experience}</p>
                  </div>
                  
                  <p className="text-gray-300 mb-6">{trainer.bio}</p>

                  {/* Button */}
                  <button className="w-full py-3 bg-red-600 text-white font-bold rounded-md hover:bg-red-700 transition-colors flex items-center justify-center group">
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Session
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Trainers */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-6">
              Why Choose Our Trainers?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Certified Professionals',
                description: 'All our trainers hold recognized certifications and continuously update their knowledge.'
              },
              {
                title: 'Personalized Approach',
                description: 'Each trainer creates customized programs tailored to your specific goals and needs.'
              },
              {
                title: 'Proven Results',
                description: 'Our trainers have helped thousands achieve their fitness goals and transform their lives.'
              }
            ].map((item, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-8 border border-gray-800 hover:border-red-600 transition-colors">
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Trainers;
