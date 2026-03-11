import React from 'react';

export default function About() {
  return (
    <div className="bg-white p-10">
      <div className="max-w-4xl mx-auto">
        
        {/* Main Content Section */}
        <div className="flex flex-col md:flex-row gap-12 items-start">
          
          {/* Smaller Image Container */}
          <div className="w-full md:w-1/3">
            <img 
              src="https://images.unsplash.com/photo-1554080353-a576cf803bda?w=400" 
              alt="Camera" 
              className="rounded-xl w-full shadow-md hover:scale-105 transition duration-300"
            />
          </div>

          {/* Expanded Content */}
          <div className="w-full md:w-2/3">
            <h1 className="text-3xl font-bold text-blue-600 mb-6">
              About MyApp
            </h1>
            
            <div className="text-gray-700 space-y-4">
              <p>
                MyApp is a digital gallery designed for those who appreciate the quiet beauty of a well-captured moment. It serves as a personal archive for high-quality imagery, focusing on nature, flowers, and the animal kingdom.
              </p>
              
              <p>
                The project started with a simple goal: to create a distraction-free environment. In a world full of cluttered feeds and complex algorithms, MyApp keeps it simple. No likes, no comments, just the images.
              </p>

              <p>
                We believe that the best way to view photography is through a clean interface that lets the colors and details stand out. Every photo is hand-picked to ensure the gallery remains a cohesive visual experience.
              </p>
            </div>
          </div>
        </div>

        {/* Informational Footer */}
        <div className="mt-16 pt-8 border-t border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-gray-900 mb-2">The Mission</h3>
            <p className="text-sm text-gray-500">
              To provide a fast, responsive, and minimalist platform for visual storytelling.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-gray-900 mb-2">The Imagery</h3>
            <p className="text-sm text-gray-500">
              All photos are sourced from Unsplash. We credit the global community of photographers who make their work available for all.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-2">The Tech</h3>
            <p className="text-sm text-gray-500">
              Built using React for logic and Tailwind CSS for styling. Optimized for speed and clarity on every device.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}