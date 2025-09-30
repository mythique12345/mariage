import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

const WeddingHero = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Date du mariage (à personnaliser)
  const weddingDate = new Date('2024-12-15T15:00:00');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate.getTime() - now;
      
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/public/images/im7.jpg"
          className="w-full h-full object-cover"
        />
        {/* Overlay sombre pour la lisibilité */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Titre principal */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light mb-4">
            Sarah <span className="text-rose-300">&</span> Thomas
          </h1>
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-white/60 w-16 md:w-24"></div>
            <Heart className="w-6 h-6 mx-4 text-rose-300 fill-current animate-pulse" />
            <div className="h-px bg-white/60 w-16 md:w-24"></div>
          </div>
          <p className="text-2xl md:text-4xl font-light text-white/90 italic">
            Notre jour parfait approche...
          </p>
        </div>

        {/* Compte à rebours */}
        <div className="mb-12">
          <h2 className="text-xl md:text-2xl font-light mb-8 text-white/90">
            Plus que...
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-lg mx-auto">
            {[
              { value: timeLeft.days, label: 'Jours' },
              { value: timeLeft.hours, label: 'Heures' },
              { value: timeLeft.minutes, label: 'Minutes' },
              { value: timeLeft.seconds, label: 'Secondes' }
            ].map((item, index) => (
              <div 
                key={index} 
                className="bg-white/10 backdrop-blur-md rounded-lg p-4 md:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="text-3xl md:text-4xl font-bold mb-2 text-white">
                  {item.value.toString().padStart(2, '0')}
                </div>
                <div className="text-sm md:text-base text-white/80 uppercase tracking-wide">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Date et lieu */}
        <div className="text-center text-white/90">
          <p className="text-lg md:text-xl mb-2">
            <span className="font-semibold">15 Décembre 2024</span>
          </p>
          <p className="text-base md:text-lg">
            Château de Versailles
          </p>
        </div>

        {/* Call to action */}
        <div className="mt-12">
          <button className="bg-rose-500 hover:bg-rose-600 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            Réserver votre place
          </button>
        </div>
      </div>

      {/* Animation CSS personnalisée */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default WeddingHero;