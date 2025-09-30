import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Camera } from 'lucide-react';

const WeddingGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Images de démonstration (à remplacer par vos vraies photos)
  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Photo de couple romantique",
      category: "couple"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Demande en mariage",
      category: "engagement"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Bagues de mariage",
      category: "details"
    },
    {
      id: 4,
      src: "images/im2.jpg",
      alt: "Bouquet de mariée",
      category: "details"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Photo de couple en nature",
      category: "couple"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Moment romantique",
      category: "engagement"
    },
    {
      id: 7,
      src: "images/im4.jpg",
      alt: "Préparatifs mariage",
      category: "details"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Danse romantique",
      category: "couple"
    }
  ];

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(images[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setSelectedImage(images[prevIndex]);
  };

  // Gestion des touches clavier
  const handleKeyPress = (e) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-24"></div>
            <Camera className="w-8 h-8 mx-4 text-rose-400" />
            <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-24"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">
            Nos clichés
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez les plus beaux moments de notre histoire d'amour à travers ces photos qui nous sont chères
          </p>
        </div>

        {/* Grille de photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div 
              key={image.id}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105"
              onClick={() => openLightbox(image, index)}
            >
              <div className="aspect-square">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay au hover */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-white text-center">
                  <Heart className="w-8 h-8 mx-auto mb-2 fill-current" />
                  <p className="text-sm font-medium">Voir en grand</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message d'encouragement */}
        <div className="text-center mt-16">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto shadow-lg border border-white/30">
            <Heart className="w-12 h-12 mx-auto mb-4 text-rose-400 fill-current" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Plus de souvenirs à venir !
            </h3>
            <p className="text-gray-600">
              Ces photos ne sont qu'un aperçu de notre bonheur. Le plus beau reste à écrire...
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
          onKeyDown={handleKeyPress}
          tabIndex={0}
        >
          {/* Bouton fermer */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-rose-300 transition-colors duration-300 z-10"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Navigation précédente */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-rose-300 transition-colors duration-300 z-10"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Navigation suivante */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-rose-300 transition-colors duration-300 z-10"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Image principale */}
          <div className="max-w-4xl max-h-full flex items-center justify-center">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {/* Indicateur de position */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  );
};

export default WeddingGallery;