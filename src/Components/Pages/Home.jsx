import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="py-12 px-4 md:px-10 w-full flex flex-col items-center justify-center bg-slate-50 box-border">
      
      <h1 className="mb-10 text-3xl md:text-5xl font-bold text-center text-slate-900 tracking-tight">
        Welcome to the <span className="text-blue-600">Photo Gallery</span>
      </h1>

      <div className="w-full max-w-5xl space-y-10">
        
        {/* SECTION 1: PHOTO LEFT */}
        <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-4 md:p-8 rounded-3xl shadow-sm border border-slate-200">
          <div className="w-full md:w-1/2 h-64 md:h-80 rounded-2xl overflow-hidden shadow-inner">
             <img 
               src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800" 
               alt="Nature Landscape" 
               className="w-full h-full object-cover" 
             />
          </div>
          <div className="w-full md:w-1/2">
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Photography allows us to capture moments that might otherwise be forgotten. 
              This photo gallery is a small collection of images that represent beauty, 
              creativity, and everyday life. Each photograph reflects a different story, emotion, or place.
            </p>
          </div>
        </div>

        {/* SECTION 2: PHOTO RIGHT */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-8 bg-white p-4 md:p-8 rounded-3xl shadow-sm border border-slate-200">
          <div className="w-full md:w-1/2 h-64 md:h-80 rounded-2xl overflow-hidden shadow-inner">
             <img 
               src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800" 
               alt="Urban City Scene" 
               className="w-full h-full object-cover" 
             />
          </div>
          <div className="w-full md:w-1/2">
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              From peaceful landscapes to vibrant city scenes, every image in this gallery 
              has been selected to inspire and create a sense of wonder. Photography is not 
              only about taking pictures, but also about observing the world from a new perspective.
            </p>
          </div>
        </div>

        {/* SECTION 3: PHOTO LEFT - FIXED */}
        <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-4 md:p-8 rounded-3xl shadow-sm border border-slate-200">
          <div className="w-full md:w-1/2 h-64 md:h-80 rounded-2xl overflow-hidden shadow-inner">
             <img 
              src="https://plus.unsplash.com/premium_photo-1721317368393-09204f05aab5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fGZyZWUlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D"
               className="w-full h-full object-cover" 
             />
          </div>
          <div className="w-full md:w-1/2">
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              This website was created to share these moments with others and to demonstrate 
              a simple web gallery built using modern web technologies. Visitors can explore 
              different photographs, learn more about the purpose of the gallery, and get 
              in touch through the contact page.
            </p>
          </div>
        </div>

      </div>

      {/* Action Button */}
      <Link to="/gallery">
        <button type="button" className="mt-12 text-white bg-blue-600 hover:bg-blue-500 font-semibold rounded-2xl text-base px-10 py-4 transition-all shadow-lg hover:scale-105 active:scale-95">
          Explore Full Gallery
        </button>
      </Link>

    </div>
  );
}