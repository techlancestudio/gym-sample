import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Users, Trophy, Star } from 'lucide-react';
import { programs, trainers, membershipPlans, testimonials } from '../data/mockData';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Transform Your Body.
            <span className="block text-red-600 mt-2">Transform Your Life.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join Iron Temple Gym and unleash your true potential with world-class trainers and equipment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-red-600 text-white text-lg font-bold rounded-md hover:bg-red-700 transition-all transform hover:scale-105 flex items-center justify-center group"
            >
              Join Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/plans"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-lg font-bold rounded-md hover:bg-white/20 transition-all border border-white/20"
            >
              View Plans
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-red-600 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '5000+', label: 'Active Members' },
              { icon: Trophy, value: '50+', label: 'Expert Trainers' },
              { icon: Target, value: '100+', label: 'Programs' },
              { icon: Star, value: '4.9', label: 'Rating' },
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600/10 rounded-lg mb-4 group-hover:bg-red-600/20 transition-colors">
                  <stat.icon className="h-8 w-8 text-red-600" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Welcome to <span className="text-red-600">Iron Temple</span>
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                At Iron Temple Gym, we believe fitness is not just a goal—it's a lifestyle. 
                Our state-of-the-art facility combines cutting-edge equipment with expert guidance 
                to help you achieve results you never thought possible.
              </p>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Whether you're looking to build muscle, lose weight, or improve your overall health, 
                our team of certified trainers will create a personalized program that fits your needs and goals.
              </p>
              <Link
                to="/programs"
                className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors"
              >
                Explore Programs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=500&fit=crop"
                alt="Gym"
                className="rounded-lg shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=500&fit=crop"
                alt="Gym"
                className="rounded-lg shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Our Programs</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose from our diverse range of fitness programs designed to help you reach your goals.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {programs.slice(0, 3).map((program) => (
              <div
                key={program.id}
                className="group bg-gray-900 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-800 hover:border-red-600"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1">{program.name}</h3>
                    <p className="text-sm text-gray-300">{program.duration} • {program.difficulty}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-400 mb-4">{program.description}</p>
                  <Link
                    to="/programs"
                    className="inline-flex items-center text-red-600 hover:text-red-500 font-medium"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/programs"
              className="inline-flex items-center px-8 py-3 bg-white/5 border border-red-600 text-white font-medium rounded-md hover:bg-red-600 transition-colors"
            >
              View All Programs
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trainers Preview */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Meet Our Trainers</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our certified trainers are dedicated to helping you achieve your fitness goals.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {trainers.slice(0, 3).map((trainer) => (
              <div
                key={trainer.id}
                className="group text-center"
              >
                <div className="relative mb-6 overflow-hidden rounded-lg">
                  <img
                    src={trainer.photo}
                    alt={trainer.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{trainer.name}</h3>
                <p className="text-red-600 mb-2">{trainer.specialty}</p>
                <p className="text-gray-400 text-sm">{trainer.experience} Experience</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/trainers"
              className="inline-flex items-center px-8 py-3 bg-white/5 border border-red-600 text-white font-medium rounded-md hover:bg-red-600 transition-colors"
            >
              Meet All Trainers
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Membership Plans</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose the perfect plan for your fitness journey.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {membershipPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-lg p-8 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-red-600/20 to-black border-2 border-red-600'
                    : 'bg-gray-900 border border-gray-800'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-gray-400">₹</span>
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400 ml-2">/{plan.duration}</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg
                        className="h-6 w-6 text-red-600 mr-3 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/plans"
                  className={`block w-full py-3 text-center font-bold rounded-md transition-colors ${
                    plan.popular
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-white/5 text-white hover:bg-white/10 border border-gray-700'
                  }`}
                >
                  Choose Plan
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">What Our Members Say</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Real stories from real people who transformed their lives at Iron Temple.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gray-900 rounded-lg p-8 border border-gray-800 hover:border-red-600/50 transition-colors"
              >
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.photo}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                    <div className="flex items-center mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 italic mb-4">"{testimonial.text}"</p>
                <p className="text-red-600 text-sm font-medium">{testimonial.program}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of members who have already transformed their lives.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-8 py-4 bg-red-600 text-white text-lg font-bold rounded-md hover:bg-red-700 transition-all transform hover:scale-105"
          >
            Join Iron Temple Today
            <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
