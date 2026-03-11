import { useState } from "react";

const photos = [
  // NATURE CATEGORY
  { id: 1, category: "Nature", title: "Lush Waterfall Oasis", src: "https://images.unsplash.com/photo-1720884413532-59289875c3e1?w=600&auto=format&fit=crop&q=60" },
  { id: 2, category: "Nature", title: "Misty Mountain Valley", src: "https://images.unsplash.com/photo-1710609942195-b9dab8f48fc6?w=600&auto=format&fit=crop&q=60" },
  { id: 3, category: "Nature", title: "Golden Ocean Sunset", src: "https://images.unsplash.com/photo-1644586383043-904de9fde5be?w=600&auto=format&fit=crop&q=60" },
  { id: 4, category: "Nature", title: "Starry Pine Silhouette", src: "https://images.unsplash.com/photo-1635627408391-8e82ac2c3b35?w=600&auto=format&fit=crop&q=60" },
  { id: 5, category: "Nature", title: "Aerial Mountain Ridge", src: "https://images.unsplash.com/photo-1502085671122-2d218cd434e6?w=600&auto=format&fit=crop&q=60" },
  { id: 6, category: "Nature", title: "Deep Sea Waves", src: "https://images.unsplash.com/photo-1611697522020-f44d4e818698?w=600&auto=format&fit=crop&q=60" },

  // FLOWERS CATEGORY
  { id: 7, category: "Flowers", title: "Bright Sunflower", src: "https://images.unsplash.com/photo-1640420806289-e8088a1cfe6d?w=600&auto=format&fit=crop&q=60" },
  { id: 8, category: "Flowers", title: "Soft Pink Blossoms", src: "https://images.unsplash.com/photo-1680879419610-d4e3434a3836?w=600&auto=format&fit=crop&q=60" },
  { id: 9, category: "Flowers", title: "Pink Spring Blossoms", src: "https://images.unsplash.com/photo-1695310553736-1441229d7a70?w=600&auto=format&fit=crop&q=60" },
  { id: 10, category: "Flowers", title: "White Daisy Bloom", src: "https://images.unsplash.com/photo-1621785244602-36754d1f8f2c?w=600&auto=format&fit=crop&q=60" },
  { id: 11, category: "Flowers", title: "Reddish Yellow Tulips", src: "https://images.unsplash.com/photo-1620906848309-7965432f67ae?w=600&auto=format&fit=crop&q=60" },
  { id: 12, category: "Flowers", title: "Deep Red Dahlia", src: "https://images.unsplash.com/photo-1695213999429-647b8542bbf0?w=600&auto=format&fit=crop&q=60" },

  // ANIMALS CATEGORY
  { id: 13, category: "Animals", title: "Cat", src: "https://images.unsplash.com/photo-1693999980290-ec27ae356574?w=600&auto=format&fit=crop&q=60" },
  { id: 14, category: "Animals", title: "Croatian Shepherd Dog", src: "https://images.unsplash.com/photo-1713955942634-0ae3aa0457af?w=600&auto=format&fit=crop&q=60" },
  { id: 15, category: "Animals", title: "Playful Orange Kitten", src: "https://images.unsplash.com/photo-1706980709179-2ad906cd6f91?w=600&auto=format&fit=crop&q=60" },
  { id: 16, category: "Animals", title: "Sheeps", src: "https://images.unsplash.com/photo-1713955942088-70912b69a5b9?w=600&auto=format&fit=crop&q=60" },
  { id: 17, category: "Animals", title: "Horse", src: "https://images.unsplash.com/photo-1728724993497-a7e6c043edb4?w=600&auto=format&fit=crop&q=60" },
  { id: 18, category: "Animals", title: "Squirrel", src: "https://images.unsplash.com/photo-1729991164686-eb67bf12133c?w=600&auto=format&fit=crop&q=60" },
];

function Gallery(){
    const [category, setCategory] = useState('All');

    let filteredPhotos= category=="All"?photos:photos.filter(photo=>photo.category==category)
    return (
        <>
       
     <div className="flex flex-wrap justify-center gap-3 mb-10 mt-10 w-full sm:gap-4">
 
  <button 
    onClick={() => setCategory("All")}
    className={`px-6 py-2 rounded-xl font-bold transition-all shadow-sm ${
      category === "All" 
      ? "bg-blue-600 text-white scale-105 shadow-blue-200" 
      : "bg-blue-50 text-blue-600 hover:bg-blue-100"
    }`}
  >
    All
  </button>

  
  <button 
    onClick={() => setCategory("Nature")}
    className={`px-6 py-2 rounded-xl font-bold transition-all shadow-sm ${
      category === "Nature" 
      ? "bg-blue-600 text-white scale-105 shadow-blue-200" 
      : "bg-blue-50 text-blue-600 hover:bg-blue-100"
    }`}
  >
    Nature
  </button>

 
  <button 
    onClick={() => setCategory("Flowers")}
    className={`px-6 py-2 rounded-xl font-bold transition-all shadow-sm ${
      category === "Flowers" 
      ? "bg-blue-600 text-white scale-105 shadow-blue-200" 
      : "bg-blue-50 text-blue-600 hover:bg-blue-100"
    }`}
  >
    Flowers
  </button>


  <button 
    onClick={() => setCategory("Animals")}
    className={`px-6 py-2 rounded-xl font-bold transition-all shadow-sm ${
      category === "Animals" 
      ? "bg-blue-600 text-white scale-105 shadow-blue-200" 
      : "bg-blue-50 text-blue-600 hover:bg-blue-100"
    }`}
  >
    Animals
  </button>
</div>
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {
            filteredPhotos.map(photo=>(
                <div key={photo.id} 
                className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
                    <div className="h-72 overflow-hidden">
        <img 
          src={photo.src} 
          alt={photo.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 p-3 rounded-4xl"
        />
      </div>

      <div className="p-6">
        <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-1">
          {photo.category}
        </p>
        <h3 className="text-slate-800 font-bold text-xl">
          {photo.title}
        </h3>
      </div>
                    </div>
            )
        
     )

        }
     </div>
     



</>
    )
}
export default Gallery;