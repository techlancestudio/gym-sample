import React, { useState } from 'react';
import { Check, CreditCard } from 'lucide-react';
import { membershipPlans } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Plans: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleChoosePlan = (planId: string) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSelectedPlan(planId);
    setShowPayment(true);
  };

  const handlePayment = () => {
    // Simulate payment processing
    alert('Payment processed successfully! (Demo mode)');
    setShowPayment(false);
    setSelectedPlan(null);
  };

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              Membership <span className="text-red-600">Plans</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Choose the perfect plan for your fitness journey. All plans include access to our world-class facilities.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {membershipPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-lg overflow-hidden transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-red-600/20 to-gray-900 border-2 border-red-600 transform scale-105'
                    : 'bg-gray-900 border border-gray-800 hover:border-red-600'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="bg-red-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Plan Name */}
                  <div className="text-center mb-8">
                    <h3 className="text-3xl font-bold text-white mb-2">{plan.name}</h3>
                    <div className="flex items-baseline justify-center mt-6">
                      <span className="text-gray-400 text-2xl">₹</span>
                      <span className="text-6xl font-bold text-white">{plan.price}</span>
                      <span className="text-gray-400 text-xl ml-2">/{plan.duration}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center h-6 w-6 rounded-full bg-red-600/20">
                            <Check className="h-4 w-4 text-red-600" />
                          </div>
                        </div>
                        <span className="ml-3 text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Button */}
                  <button
                    onClick={() => handleChoosePlan(plan.id)}
                    className={`w-full py-4 text-center font-bold rounded-md transition-all ${
                      plan.popular
                        ? 'bg-red-600 text-white hover:bg-red-700 transform hover:scale-105'
                        : 'bg-white/5 text-white hover:bg-white/10 border border-gray-700 hover:border-red-600'
                    }`}
                  >
                    Choose {plan.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Modal */}
      {showPayment && selectedPlan && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-lg max-w-md w-full p-8 border border-red-600">
            <h3 className="text-2xl font-bold text-white mb-6">Complete Payment</h3>
            
            <div className="mb-6">
              <p className="text-gray-400 mb-2">Selected Plan</p>
              <p className="text-white font-bold text-xl">
                {membershipPlans.find(p => p.id === selectedPlan)?.name}
              </p>
              <p className="text-red-600 font-bold text-2xl mt-2">
                ₹{membershipPlans.find(p => p.id === selectedPlan)?.price}
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-gray-400 mb-2">Card Number</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-3 bg-black border border-gray-700 rounded-md text-white focus:border-red-600 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-gray-400 mb-2">Expiry</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-md text-white focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2">CVV</label>
                <input
                  type="text"
                  placeholder="123"
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-md text-white focus:border-red-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowPayment(false);
                  setSelectedPlan(null);
                }}
                className="flex-1 py-3 bg-gray-800 text-white font-bold rounded-md hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePayment}
                className="flex-1 py-3 bg-red-600 text-white font-bold rounded-md hover:bg-red-700 transition-colors flex items-center justify-center"
              >
                <CreditCard className="mr-2 h-5 w-5" />
                Pay Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: 'Can I upgrade my membership plan?',
                a: 'Yes! You can upgrade your plan at any time. The price difference will be prorated.'
              },
              {
                q: 'Is there a cancellation fee?',
                a: 'No cancellation fees. You can cancel anytime before your next billing cycle.'
              },
              {
                q: 'Do you offer student discounts?',
                a: 'Yes! Students get 20% off on all plans with valid student ID.'
              },
              {
                q: 'Can I pause my membership?',
                a: 'Elite members can pause their membership for up to 2 months per year.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                <h3 className="text-lg font-bold text-white mb-2">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Plans;
