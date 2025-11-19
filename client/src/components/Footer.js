import React from 'react';

function Footer() {
  return (
    <footer className="bg-primary rounded-t-[3rem] mt-20 shadow-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-4xl">🐝</span>
              <h2 className="text-2xl font-bold">
                <span className="text-accent-coral">Bite</span>
                <span className="text-accent-orange">Buzz</span>
              </h2>
            </div>
            <p className="text-neutral-700 text-sm font-medium">
              Turn your ingredients into delicious meals! 🍳✨
            </p>
            <div className="flex space-x-3 text-2xl">
              <span>🍕</span>
              <span>🍜</span>
              <span>🥗</span>
              <span>🍰</span>
              <span>🌮</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-accent-orange">Quick Bites</h3>
            <ul className="space-y-2 text-neutral-700">
              <li><a href="#" className="hover:text-accent-coral transition font-medium">🏠 Home</a></li>
              <li><a href="#" className="hover:text-accent-coral transition font-medium">📖 My Recipes</a></li>
              <li><a href="#" className="hover:text-accent-coral transition font-medium">❤️ Favorites</a></li>
              <li><a href="#" className="hover:text-accent-coral transition font-medium">🛒 Shopping List</a></li>
            </ul>
          </div>

          {/* Fun Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-accent-peach">Cooking Vibes</h3>
            <div className="space-y-3">
              <p className="text-neutral-700 text-sm italic font-medium">"Life is short, eat the cake first! 🍰"</p>
              <p className="text-neutral-700 text-sm italic font-medium">"Cooking is love made visible 💕"</p>
              <p className="text-neutral-700 text-sm italic font-medium">"Good food = Good mood! 😋"</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-primary-dark mt-8 pt-8 text-center">
          <p className="text-neutral-600 text-sm font-medium">
            Made with 💖 and lots of 🍕 | © 2025 BiteBuzz | Let's cook something amazing!
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
