import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Users, Camera, Music, Heart, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const WeddingProgram = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Images pour le carrousel du mariage à la coutume
  const customWeddingImages = [
    {
      src: "/images/im33.jpg",
      alt: "Cérémonie traditionnelle"
    },
    {
      src: "/images/cou1.jpg",
      alt: "Rituel traditionnel"
    },
  ];

  // Auto-défilement des images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === customWeddingImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [customWeddingImages.length]);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === customWeddingImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? customWeddingImages.length - 1 : prevIndex - 1
    );
  };

  const customWeddingEvents = [
    {
      time: "10:00",
      title: "Arrivée de la famille du marié",
      description: "Accueil traditionnel avec musique et danses, barrières",
      icon: Music
    },
    {
      time: "11:30",
      title: "Cérémonie dot",
      description: "Selon les traditions",
      icon: Star
    },
    {
      time: "17:00",
      title: "Séance photos",
      description: "Photos de famille en tenues traditionnelles",
      icon: Camera
    }
  ];

  return (
    <section id="ceremony" className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête général */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-24"></div>
            <Calendar className="w-8 h-8 mx-4 text-rose-400" />
            <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-24"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">
            Programme de nos Cérémonies
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nous célèbrerons notre union selon nos traditions familiales puis officiellement à la mairie. 
            Découvrez le programme détaillé de ces deux journées exceptionnelles.
          </p>
        </div>

        {/* Section Mariage à la Coutume */}
        <div className="mb-20">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden">
            
            {/* En-tête section coutume */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-8 text-white">
              <div className="flex items-center justify-center mb-4">
                <Star className="w-8 h-8 mr-3" />
                <h3 className="text-3xl md:text-4xl font-serif">Mariage à la Coutume</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="flex items-center justify-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium">Samedi 14 Décembre 2024</span>
                </div>
                <div className="flex items-center justify-center">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium">8h00 - 18h00</span>
                </div>
                <div className="flex items-center justify-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span className="font-medium">Maison familiale, Nzeng-Ayong</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
              
              {/* Carrousel d'images */}
              <div className="order-2 lg:order-1">
                <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                  <img 
                    src={customWeddingImages[currentImageIndex].src} 
                    alt={customWeddingImages[currentImageIndex].alt}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  
                  {/* Overlay avec gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  
                  {/* Navigation */}
                  <button 
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-all duration-300"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  
                  <button 
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-all duration-300"
                  >
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                  
                  {/* Indicateurs */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {customWeddingImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Programme détaillé */}
              <div className="order-1 lg:order-2">
                <h4 className="text-2xl font-serif text-gray-800 mb-6">Programme de la journée</h4>
                
                <div className="space-y-4">
                  {customWeddingEvents.map((event, index) => {
                    const Icon = event.icon;
                    return (
                      <div key={index} className="flex items-start p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-100">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mr-4">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        
                        <div className="flex-grow">
                          <div className="flex items-center mb-1">
                            <span className="bg-amber-500 text-white text-sm font-semibold px-3 py-1 rounded-full mr-3">
                              {event.time}
                            </span>
                            <h5 className="font-semibold text-gray-800">{event.title}</h5>
                          </div>
                          <p className="text-gray-600 text-sm">{event.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Mariage Civil */}
        <div>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden">
            
            {/* En-tête section civile */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-8 text-white">
              <div className="flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 mr-3 fill-current" />
                <h3 className="text-3xl md:text-4xl font-serif">Mariage Civil</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="flex items-center justify-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium">Dimanche 15 Décembre 2024</span>
                </div>
                <div className="flex items-center justify-center">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium">15h00</span>
                </div>
                <div className="flex items-center justify-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span className="font-medium">Mairie du bonheur, Ozangué</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
              
              {/* Image de la mairie */}
              <div>
                <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                  <img 
                    src="/images/ci1.jpg" 
                    alt="Mairie - Cérémonie civile"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  
                  <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-sm rounded-lg p-3">
                    <p className="text-white font-medium">Mairie du 3ème arrondissement</p>
                    <p className="text-white/80 text-sm">Salle 2</p>
                  </div>
                </div>
              </div>

              {/* Informations de la cérémonie civile */}
              <div>
                <h4 className="text-2xl font-serif text-gray-800 mb-6">Cérémonie officielle</h4>
                
                <div className="space-y-6">
                  <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                    <div className="flex items-center mb-3">
                      <Clock className="w-5 h-5 text-blue-500 mr-2" />
                      <h5 className="font-semibold text-gray-800">Horaires détaillés</h5>
                    </div>
                    <div className="space-y-2 text-gray-600">
                      <p><strong>14h30</strong> - Arrivée et accueil des invités</p>
                      <p><strong>15h00</strong> - Début de la cérémonie civile</p>
                      <p><strong>15h45</strong> - Échange des anneaux et signatures</p>
                      <p><strong>16h00</strong> - Photos officielles sur le parvis</p>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                    <div className="flex items-center mb-3">
                      <Users className="w-5 h-5 text-purple-500 mr-2" />
                      <h5 className="font-semibold text-gray-800">Informations pratiques</h5>
                    </div>
                    <div className="space-y-2 text-gray-600">
                      <p><strong>Témoins :</strong> Léa Martin & Pierre Dubois</p>
                      <p><strong>Officiant :</strong> M. Jean Durand, Maire adjoint</p>
                      <p><strong>Dress code :</strong> Tenue de ville élégante</p>
                      <p><strong>Durée :</strong> Environ 30 minutes</p>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                    <div className="flex items-center mb-3">
                      <MapPin className="w-5 h-5 text-green-500 mr-2" />
                      <h5 className="font-semibold text-gray-800">Accès & Parking</h5>
                    </div>
                    <div className="space-y-2 text-gray-600">
                      <p><strong>Bus :</strong> rond-point de la démocratie</p>
                      <p><strong>Parking :</strong> en face de la mairie</p>
                      <p><strong>Vélib' :</strong> Stations à proximité</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Soirée dansante */}
        <div className="mt-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden">
            
            {/* En-tête section soirée */}
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-8 text-white">
              <div className="flex items-center justify-center mb-4">
                <Music className="w-8 h-8 mr-3" />
                <h3 className="text-3xl md:text-4xl font-serif">Soirée Dansante</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="flex items-center justify-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium">Dimanche 15 Décembre 2024</span>
                </div>
                <div className="flex items-center justify-center">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium">20h00 - 02h00</span>
                </div>
                <div className="flex items-center justify-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span className="font-medium">Salle des fêtes, Paris</span>
                </div>
              </div>
            </div>

            {/* Contenu soirée */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
              
              {/* Image de la soirée */}
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="/images/soirée1.jpg"
                  alt="Soirée dansante"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>

              {/* Programme soirée */}
              <div>
                <h4 className="text-2xl font-serif text-gray-800 mb-6">Programme de la soirée</h4>
                <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                  <div className="flex items-center mb-3">
                    <Clock className="w-5 h-5 text-blue-500 mr-2" />
                    <h5 className="font-semibold text-gray-800">Horaires détaillés</h5>
                  </div>
                  <div className="space-y-2 text-gray-600">
                    <p><strong>20h30</strong> - Cocktail de bienvenue</p>
                    <p><strong>21h30</strong> - Dîner</p>
                    <p><strong>23h05</strong> - Ouverture du bal</p>
                    <p><strong>00h00</strong> - Buffet de desserts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Message final */}
        <div className="mt-16 text-center">
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-rose-500 to-pink-500 p-8 rounded-3xl text-white shadow-xl">
            <Heart className="w-12 h-12 mx-auto mb-4 fill-current animate-pulse" />
            <h3 className="text-2xl font-semibold mb-4">Deux cérémonies, un seul amour</h3>
            <p className="text-rose-100 text-lg leading-relaxed">
              Ces deux célébrations représentent l'union de nos traditions et de notre avenir. 
              Votre présence à nos côtés rendra ces moments encore plus précieux et inoubliables.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WeddingProgram;
