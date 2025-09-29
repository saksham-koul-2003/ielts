import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="gradient-bg min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Master IELTS with
              <span className="block text-yellow-300">Expert Guidance</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Join thousands of successful students who achieved their dream band scores with our comprehensive IELTS preparation program.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl">
                Start Free Trial
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-primary-600 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200">
                Watch Demo
              </button>
            </div>
            <div className="mt-8 flex items-center space-x-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">10,000+</div>
                <div className="text-blue-100">Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">95%</div>
                <div className="text-blue-100">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">4.9/5</div>
                <div className="text-blue-100">Rating</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image/Illustration */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-center">
                <div className="w-32 h-32 bg-yellow-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-16 h-16 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">IELTS Band 7+ Guaranteed</h3>
                <p className="text-blue-100 mb-6">
                  Our proven methodology and expert instructors will help you achieve your target band score.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-yellow-300 font-bold text-lg">Speaking</div>
                    <div className="text-blue-100 text-sm">Practice Sessions</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-yellow-300 font-bold text-lg">Writing</div>
                    <div className="text-blue-100 text-sm">Expert Feedback</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-yellow-300 font-bold text-lg">Reading</div>
                    <div className="text-blue-100 text-sm">Strategy Training</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-yellow-300 font-bold text-lg">Listening</div>
                    <div className="text-blue-100 text-sm">Real Tests</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-full opacity-20 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
