import { useState } from 'react';
import { Heart, Star, Sparkles, Calendar, MapPin, Plane, Home, ChevronLeft, ChevronRight } from 'lucide-react';

const OurStory = () => {
  const [activeStory, setActiveStory] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState({});

  const storyEvents = [
    {
      id: 1,
      date: "14 Février 2019",
      title: "Notre première rencontre",
      description: "Un café qui a changé nos vies pour toujours. Ce jour-là, nos regards se sont croisés et plus rien n'a été pareil.",
      fullStory: "C'était une froide journée de février, et nous étions tous les deux dans ce petit café du centre-ville. Sarah lisait un livre près de la fenêtre, et Thomas commandait son café habituel. Un sourire timide, quelques mots échangés sur le livre qu'elle lisait, et voilà comment tout a commencé. Qui aurait cru qu'une simple conversation sur la littérature nous mènerait jusqu'ici ?",
      location: "Café des Arts, Paris",
      icon: Heart,
      color: "from-pink-400 to-rose-500",
      images: [
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: 2,
      date: "15 Mai 2019",
      title: "Premier rendez-vous officiel",
      description: "Une soirée magique qui nous a fait comprendre que nous étions faits l'un pour l'autre.",
      fullStory: "Thomas avait choisi ce petit restaurant italien dans le Marais. Sarah était arrivée avec 10 minutes de retard (comme d'habitude !), mais son sourire avait effacé toute impatience. Nous avons parlé jusqu'à la fermeture du restaurant, puis nous avons marché le long de la Seine jusqu'aux premières lueurs de l'aube. Cette nuit-là, nous avons su que c'était le début de quelque chose de merveilleux.",
      location: "Restaurant La Bella Vita, Paris",
      icon: Star,
      color: "from-purple-400 to-pink-500",
      images: [
        "/public/images/imi.jpg",
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: 3,
      date: "22 Décembre 2019",
      title: "Premier 'Je t'aime'",
      description: "Sous les lumières de Noël, nous nous sommes avoué nos sentiments les plus profonds.",
      fullStory: "Les Champs-Élysées étaient illuminés de mille feux pour Noël. Nous nous promenions main dans la main quand la neige a commencé à tomber doucement. Thomas s'est arrêté au milieu de la foule, a pris les mains de Sarah dans les siennes et lui a dit ces trois mots magiques. Les larmes de bonheur de Sarah ont brillé sous les guirlandes lumineuses. Ce moment restera gravé dans nos cœurs pour l'éternité.",
      location: "Champs-Élysées, Paris",
      icon: Sparkles,
      color: "from-blue-400 to-purple-500",
      images: [
        "https://images.unsplash.com/photo-1482686115713-0fbcaced6e28?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1543589077-47d81606c1bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: 4,
      date: "14 Juillet 2021",
      title: "Emménagement ensemble",
      description: "Notre petit nid d'amour dans le 11ème arrondissement, le début de notre vie à deux.",
      fullStory: "Après des mois de recherche, nous avons trouvé notre petit appartement avec vue sur les toits parisiens. Les cartons, les meubles IKEA, les disputes amicales sur la décoration... Tout était parfait ! Sarah voulait absolument des plantes partout, Thomas insistait pour son coin gaming. Au final, nous avons créé un espace qui nous ressemble parfaitement. Notre premier chez-nous.",
      location: "11ème arrondissement, Paris",
      icon: Home,
      color: "from-green-400 to-blue-500",
      images: [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: 5,
      date: "10 Août 2022",
      title: "Voyage en Italie",
      description: "Deux semaines inoubliables entre Rome, Florence et la côte Amalfitaine.",
      fullStory: "Notre premier grand voyage ensemble ! Thomas avait tout planifié dans les moindres détails (ou presque). Entre les gelatos à Rome, les couchers de soleil en Toscane et les balades romantiques à Positano, ce voyage a renforcé notre complicité. Sans oublier cette soirée où nous nous sommes perdus dans les ruelles de Florence et avons fini par danser sur une petite place éclairée par la lune.",
      location: "Italie",
      icon: Plane,
      color: "from-yellow-400 to-orange-500",
      images: [
        "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1544427920-c49ccfb85579?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: 6,
      date: "3 Mars 2024",
      title: "La demande en mariage",
      description: "Au sommet de Montmartre, Thomas a mis un genou à terre et a changé nos vies pour toujours.",
      fullStory: "Thomas était nerveux depuis des semaines, et Sarah commençait à se douter de quelque chose ! Il avait choisi le Sacré-Cœur au coucher du soleil, leur lieu préféré à Paris. Quand il s'est agenouillé avec la bague de grand-mère, Sarah a d'abord cru à une blague. Puis elle a vu ses yeux brillants d'émotion et a dit OUI avant même qu'il ne termine sa phrase ! Les touristes ont applaudi, et nous avons pleuré de bonheur.",
      location: "Sacré-Cœur, Montmartre",
      icon: Heart,
      color: "from-rose-400 to-pink-600",
      images: [
        "/public/images/dem2.jpg",
        "/public/images/dem.jpg",
        
        "/public/images/dem4.jpg"
      ]
    }
  ];

  const openStory = (story) => {
    setActiveStory(story);
  };

  const closeStory = () => {
    setActiveStory(null);
  };

  const nextImage = (eventId, totalImages) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [eventId]: ((prev[eventId] || 0) + 1) % totalImages
    }));
  };

  const prevImage = (eventId, totalImages) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [eventId]: ((prev[eventId] || 0) - 1 + totalImages) % totalImages
    }));
  };

  const goToImage = (eventId, imageIndex) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [eventId]: imageIndex
    }));
  };

  return (
    <section id="story" className="py-20 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-24"></div>
            <Heart className="w-8 h-8 mx-4 text-rose-400 fill-current animate-pulse" />
            <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-24"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">
            Notre Histoire d'Amour
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            De notre première rencontre à la demande en mariage, découvrez les moments qui ont marqué notre parcours vers le bonheur éternel
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Ligne centrale */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-300 via-rose-300 to-purple-300 rounded-full opacity-60"></div>
          
          {storyEvents.map((event, index) => {
            const Icon = event.icon;
            const isEven = index % 2 === 0;
            const currentImg = currentImageIndex[event.id] || 0;
            
            return (
              <div key={event.id} className={`relative mb-16 ${isEven ? 'md:text-right' : ''}`}>
                {/* Point sur la timeline */}
                <div className={`absolute left-8 md:left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-br ${event.color} rounded-full border-4 border-white shadow-lg z-10`}></div>
                
                {/* Icône */}
                <div className={`absolute left-5 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1.5 w-12 h-12 bg-gradient-to-br ${event.color} rounded-full flex items-center justify-center shadow-xl z-20`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                {/* Contenu */}
                <div className={`ml-24 md:ml-0 ${isEven ? 'md:pr-16' : 'md:pl-16'} ${isEven ? 'md:mr-12' : 'md:ml-12'}`}>
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-500 overflow-hidden">
                    
                    {/* Carrousel d'images */}
                    <div className="relative h-96 overflow-hidden">
                      <img 
                        src={event.images[currentImg]} 
                        alt={`${event.title} - Image ${currentImg + 1}`}
                        className="w-full h-full object-cover transition-all duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${event.color} opacity-40`}></div>
                      
                      {/* Boutons de navigation du carrousel */}
                      {event.images.length > 1 && (
                        <>
                          <button 
                            onClick={(e) => { e.stopPropagation(); prevImage(event.id, event.images.length); }}
                            className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); nextImage(event.id, event.images.length); }}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      
                      {/* Indicateurs de pagination */}
                      {event.images.length > 1 && (
                        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2">
                          {event.images.map((_, imgIndex) => (
                            <button
                              key={imgIndex}
                              onClick={(e) => { e.stopPropagation(); goToImage(event.id, imgIndex); }}
                              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                imgIndex === currentImg 
                                  ? 'bg-white scale-125' 
                                  : 'bg-white/50 hover:bg-white/80'
                              }`}
                            />
                          ))}
                        </div>
                      )}

                      {/* Date sur l'image */}
                      <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {event.date}
                      </div>

                      {/* Indicateur du nombre d'images */}
                      {event.images.length > 1 && (
                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs">
                          {currentImg + 1}/{event.images.length}
                        </div>
                      )}
                    </div>
                    
                    {/* Contenu texte */}
                    <div className="p-6 cursor-pointer" onClick={() => openStory(event)}>
                      {/* Titre */}
                      <h3 className="text-xl md:text-2xl font-serif font-semibold text-gray-800 mb-3">
                        {event.title}
                      </h3>
                      
                      {/* Description courte */}
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {event.description}
                      </p>
                      
                      {/* Lieu */}
                      <div className="flex items-center text-gray-500 text-sm mb-4">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                      
                      {/* Call to action */}
                      <button className="inline-flex items-center text-rose-500 font-medium text-sm hover:text-rose-600 transition-colors duration-300">
                        Lire l'histoire complète 
                        <span className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Message final */}
        <div className="text-center mt-16">
          <div className="relative max-w-2xl mx-auto bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <img 
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Fond romantique"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="relative z-10 p-8">
              <Heart className="w-16 h-16 mx-auto mb-6 text-rose-400 fill-current animate-bounce" />
              <h3 className="text-2xl font-serif text-gray-800 mb-4">
                Et maintenant...
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Après 5 années merveilleuses ensemble, nous nous apprêtons à écrire le plus beau chapitre de notre histoire. 
                Merci d'être là pour partager ce moment unique avec nous !
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal pour l'histoire complète */}
      {activeStory && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={closeStory}>
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            
            {/* Carrousel d'images dans la modal */}
            <div className="relative h-64 rounded-t-3xl overflow-hidden">
              <img 
                src={activeStory.images[currentImageIndex[activeStory.id] || 0]} 
                alt={activeStory.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${activeStory.color} opacity-60`}></div>
              
              {/* Navigation dans la modal */}
              {activeStory.images.length > 1 && (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevImage(activeStory.id, activeStory.images.length); }}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextImage(activeStory.id, activeStory.images.length); }}
                    className="absolute right-14 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              
              {/* Bouton fermer */}
              <button 
                onClick={closeStory}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 text-xl"
              >
                ×
              </button>
            </div>

            {/* Contenu */}
            <div className="p-8">
              <div className={`inline-block px-4 py-2 bg-gradient-to-r ${activeStory.color} text-white text-sm font-semibold rounded-full mb-4`}>
                {activeStory.date}
              </div>
              
              <h3 className="text-2xl md:text-3xl font-serif text-gray-800 mb-4">
                {activeStory.title}
              </h3>
              
              <div className="flex items-center text-gray-500 text-sm mb-6">
                <MapPin className="w-4 h-4 mr-2" />
                {activeStory.location}
              </div>
              
              <p className="text-gray-700 leading-relaxed text-lg">
                {activeStory.fullStory}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default OurStory;