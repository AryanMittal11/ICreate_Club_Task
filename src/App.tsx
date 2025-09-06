import React, { useState } from 'react';
import { Menu, X, ChevronLeft, ChevronRight, Linkedin, Github } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="relative z-50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">iC</span>
              </div>
              <span className="text-white text-xl font-semibold">iCreate</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">EVENTS</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">TEAM</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">CONTACT</a>
            </nav>
            
            {/* Log In Button */}
            <button className="hidden md:block border border-gray-600 px-4 py-2 rounded text-white text-sm hover:border-gray-400 transition-colors">
              Log In
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-gray-900 border-t border-gray-800 md:hidden">
            <nav className="container mx-auto px-6 py-4 space-y-4">
              <a href="#" className="block text-gray-300 hover:text-white transition-colors text-sm font-medium">EVENTS</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors text-sm font-medium">TEAM</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors text-sm font-medium">CONTACT</a>
              <button className="w-full border border-gray-600 px-4 py-2 rounded text-white text-sm">
                Log In
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              Bring Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Boldest</span><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Ideas</span> to Life.<br />
              Instantly.
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              iCreate is the ultimate platform for innovators and thinkers. 
              Stop planning and start building with tools designed to 
              accelerate your creative process.
            </p>
            <button className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 rounded text-white font-medium hover:from-blue-600 hover:to-purple-600 transition-all">
              Explore Events
            </button>
          </div>

          {/* Event Card */}
          <div className="relative">
            <div className="bg-gray-800 rounded-lg p-8 border-l-4 border-pink-500">
              <div className="flex items-center justify-between mb-4">
                <button className="text-gray-400 hover:text-white">
                  <ChevronLeft size={20} />
                </button>
                <h3 className="text-white text-xl font-semibold">RoboWar Event</h3>
                <button className="text-gray-400 hover:text-white">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Club Details Section */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-16">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Club Details</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-gray-800 rounded-lg p-6 relative">
            <div className="absolute top-4 left-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              1
            </div>
            <div className="mt-8">
              <h3 className="text-white text-lg font-semibold mb-4">Workshops and Seminars</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Regular sessions hosted by industry experts and faculty provide students with technical knowledge and practical skills to apply in their projects. These workshops cover a wide range of topics, ensuring students stay up-to-date with emerging trends and technologies.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-800 rounded-lg p-6 relative">
            <div className="absolute top-4 left-4 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              2
            </div>
            <div className="mt-8">
              <h3 className="text-white text-lg font-semibold mb-4">Networking and Resource Sharing</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                iCreate connects students with alumni, professionals, and peers, creating opportunities for knowledge exchange and collaboration. In addition, the community offers access to essential tools, software, and mentorship to help students develop their projects and enhance their technical abilities.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-800 rounded-lg p-6 relative">
            <div className="absolute top-4 left-4 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              3
            </div>
            <div className="mt-8">
              <h3 className="text-white text-lg font-semibold mb-4">Project Showcases and Mega Events</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Students can showcase their projects, receive feedback, and gain recognition during regular presentations and competitions such as RoboWar not only inspire creativity and competition but also allow students to collaborate and test their skills in real-world scenarios.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet The Team Section */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-16">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Meet The Team</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Team Member 1 */}
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              AV
            </div>
            <h4 className="text-white font-semibold mb-1">Alex Volkov</h4>
            <p className="text-gray-400 text-sm mb-3">President</p>
            <div className="flex justify-center space-x-2">
              <Linkedin size={16} className="text-gray-400 hover:text-white cursor-pointer" />
              <Github size={16} className="text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Team Member 2 */}
          <div className="text-center">
            <div className="w-20 h-20 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              BD
            </div>
            <h4 className="text-white font-semibold mb-1">Ben Carter</h4>
            <p className="text-gray-400 text-sm mb-3">Vice President</p>
            <div className="flex justify-center space-x-2">
              <Linkedin size={16} className="text-gray-400 hover:text-white cursor-pointer" />
              <Github size={16} className="text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Team Member 3 */}
          <div className="text-center">
            <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              CH
            </div>
            <h4 className="text-white font-semibold mb-1">Chloe Davis</h4>
            <p className="text-gray-400 text-sm mb-3">Events Lead</p>
            <div className="flex justify-center space-x-2">
              <Linkedin size={16} className="text-gray-400 hover:text-white cursor-pointer" />
              <Github size={16} className="text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Team Member 4 */}
          <div className="text-center">
            <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              DL
            </div>
            <h4 className="text-white font-semibold mb-1">David Lee</h4>
            <p className="text-gray-400 text-sm mb-3">Tech Lead</p>
            <div className="flex justify-center space-x-2">
              <Linkedin size={16} className="text-gray-400 hover:text-white cursor-pointer" />
              <Github size={16} className="text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>
      </section>

      {/* Got a Query Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">
            Got a <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Query?</span>
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Fire away with your technical questions, project ideas, or collaboration 
            requests. Let's build something great together.
          </p>
          
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 rounded text-white font-medium hover:from-blue-600 hover:to-purple-600 transition-all">
            Contact Us →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">iC</span>
              </div>
              <span className="text-white font-semibold">iCreate</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2025 iCreate. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;