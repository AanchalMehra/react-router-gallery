import React from 'react';

export default function Contact() {
  return (
    <div className="bg-white p-10">
      <div className="max-w-4xl mx-auto">
        
        <div className="flex flex-col md:flex-row gap-10">
          
          {/* Info Section */}
          <div className="w-full md:w-1/3">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">Contact MyApp</h1>
            
            <div className="text-gray-600">
              <p className="font-bold text-black">Email</p>
              <a href="mailto:hello@myapp.com" className="text-blue-600 hover:underline">
        hello@myapp.com
      </a>
              
              <p className="font-bold text-black">Address</p>
              <p>24th Main Road, HSR Layout</p>
              <p>Sector 2, Bengaluru</p>
              <p>Karnataka 560102, India</p>
            </div>
          </div>

          {/* Small Form Section */}
          <div className="w-full md:w-1/2">
            <form className="flex flex-col gap-4">
              <div>
                <p className="text-sm font-bold mb-1">Name</p>
                <input 
                  type="text" 
                  placeholder="Your Name"
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>

              <div>
                <p className="text-sm font-bold mb-1">Email</p>
                <input 
                  type="email" 
                  placeholder="Your Email"
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>

              <div>
                <p className="text-sm font-bold mb-1">Message</p>
                <textarea 
                  placeholder="Message"
                  className="w-full p-2 border border-gray-300 rounded h-24"
                ></textarea>
              </div>

              <button className="bg-blue-600 text-white font-bold py-2 px-4 rounded w-max">
                Send Message
              </button>
            </form>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-200">
          <p className="text-gray-400 text-sm">MyApp 2026 • Made in India</p>
        </div>

      </div>
    </div>
  );
}