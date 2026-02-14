import { useState } from 'react'

export default function Hero({ onStart }) {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="max-w-4xl w-full text-center">
                {/* Logo/Icon */}
                <div className="mb-8 flex justify-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-gem-purple to-gem-pink rounded-full blur-2xl opacity-30 pulse-glow"></div>
                        <div className="relative w-24 h-24 bg-gradient-to-br from-gem-purple to-gem-pink rounded-full flex items-center justify-center">
                            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Hero Text */}
                <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                    Hidden Gem Hunter
                </h1>
                <p className="text-xl text-gray-300 mb-4">
                    Your AI-Powered Concierge for Un-Googleable Experiences
                </p>
                <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
                    Skip the tourist traps. Discover authentic local culture, secret viewpoints, and hole-in-the-wall culinary legends.
                    Dynamic planning that adapts to your journey in real-time.
                </p>

                {/* CTA Button */}
                <button
                    onClick={onStart}
                    className="group relative px-12 py-4 bg-gradient-to-r from-gem-purple to-gem-pink rounded-xl font-semibold text-lg text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
                >
                    <span className="relative z-10">Start Your Journey</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>

                {/* Features */}
                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FeatureCard
                        icon={
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        }
                        title="Real-Time Adaptation"
                        description="Plans update dynamically when meetings run late or flights delay"
                    />
                    <FeatureCard
                        icon={
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        }
                        title="Authenticity First"
                        description="Curated spots with high authenticity scores, not tourist ratings"
                    />
                    <FeatureCard
                        icon={
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                            </svg>
                        }
                        title="Smart Logistics"
                        description="Integrated with Maps & Calendar for seamless execution"
                    />
                </div>
            </div>
        </div>
    )
}

function FeatureCard({ icon, title, description }) {
    return (
        <div className="glass rounded-xl p-6 hover:border-gem-purple transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
            <div className="text-gem-purple mb-4">{icon}</div>
            <h3 className="text-lg font-semibold mb-2 text-white">{title}</h3>
            <p className="text-sm text-gray-400">{description}</p>
        </div>
    )
}
