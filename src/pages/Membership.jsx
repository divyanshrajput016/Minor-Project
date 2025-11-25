import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Check, CreditCard } from 'lucide-react';

const PLANS = [
    {
        id: 1,
        name: "Basic",
        price: "$29",
        period: "/month",
        features: ["Access to gym facilities", "Basic nutrition guide", "Locker access"],
        color: "border-gray-600",
        buttonColor: "bg-gray-700 hover:bg-gray-600"
    },
    {
        id: 2,
        name: "Pro",
        price: "$59",
        period: "/month",
        features: ["All Basic features", "Unlimited group classes", "Personalized workout plan", "Sauna access"],
        popular: true,
        color: "border-gym-red",
        buttonColor: "bg-gym-red hover:bg-red-700"
    },
    {
        id: 3,
        name: "Elite",
        price: "$99",
        period: "/month",
        features: ["All Pro features", "4x Personal Training sessions", "Monthly nutrition consultation", "Priority support"],
        color: "border-gray-600",
        buttonColor: "bg-gray-700 hover:bg-gray-600"
    }
];

export default function Membership() {
    const containerRef = useRef();

    useGSAP(() => {
        gsap.from(".plan-card", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out"
        });
    }, { scope: containerRef });

    const handleSubscribe = (planName) => {
        // Mock payment integration
        alert(`Redirecting to payment gateway for ${planName} plan...`);
        // In a real app, you would integrate Stripe or Razorpay here
        // const stripe = await loadStripe('pk_test_...');
        // stripe.redirectToCheckout({ ... });
    };

    return (
        <div className="min-h-screen pt-20 pb-10 px-4 container mx-auto text-white">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gym-red">Choose Your Plan</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Invest in your health with our flexible membership options. No hidden fees, cancel anytime.
                </p>
            </div>

            <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {PLANS.map((plan) => (
                    <div
                        key={plan.id}
                        className={`plan-card relative bg-gym-dark p-8 rounded-2xl border-2 ${plan.color} flex flex-col transition-transform hover:-translate-y-2 duration-300`}
                    >
                        {plan.popular && (
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gym-red text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                                Most Popular
                            </div>
                        )}

                        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                        <div className="flex items-baseline mb-6">
                            <span className="text-4xl font-bold">{plan.price}</span>
                            <span className="text-gray-400 ml-1">{plan.period}</span>
                        </div>

                        <ul className="space-y-4 mb-8 flex-grow">
                            {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start">
                                    <Check size={20} className="text-green-500 mr-3 flex-shrink-0" />
                                    <span className="text-gray-300">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <button
                            onClick={() => handleSubscribe(plan.name)}
                            className={`w-full py-3 px-6 rounded-lg font-bold text-white transition-colors flex items-center justify-center ${plan.buttonColor}`}
                        >
                            <CreditCard size={20} className="mr-2" /> Subscribe Now
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-20 text-center bg-gym-dark p-8 rounded-xl border border-gym-gray max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold mb-4">Need a Custom Plan?</h2>
                <p className="text-gray-400 mb-6">
                    We offer corporate memberships and family packages. Contact our sales team for a personalized quote.
                </p>
                <button className="border border-white hover:bg-white hover:text-gym-black text-white font-bold py-2 px-6 rounded transition-colors">
                    Contact Sales
                </button>
            </div>
        </div>
    );
}
