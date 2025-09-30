import { useState, useEffect } from 'react';
import { Gift, Heart, Check, Users, MapPin, CreditCard, Plane, Home, Camera, AlertCircle } from 'lucide-react';

const GiftList = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [reservedGifts, setReservedGifts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Configuration Firebase - REMPLACEZ PAR VOS PROPRES IDENTIFIANTS
  const FIREBASE_CONFIG = {
    databaseURL: 'https://votre-projet.firebaseio.com', // À REMPLACER
    projectId: 'votre-projet-id' // À REMPLACER
  };

  const giftCategories = [
    { id: 'all', name: 'Tous', icon: Gift },
    { id: 'house', name: 'Maison', icon: Home },
    { id: 'travel', name: 'Voyage', icon: Plane },
    { id: 'experiences', name: 'Expériences', icon: Camera },
    { id: 'money', name: 'Participation', icon: CreditCard }
  ];

  const giftItems = [
    {
      id: 1,
      category: 'house',
      name: 'Machine à café',
      description: 'Pour nos petits déjeuners en amoureux',
      price: '25000 CFA',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      store: 'Amazon',
      priority: 'high'
    },
    {
      id: 2,
      category: 'house',
      name: 'Service de table',
      description: 'Pour recevoir famille et amis',
      price: '18000 CFA',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      store: 'Maisons du Monde',
      priority: 'medium'
    },
    {
      id: 3,
      category: 'travel',
      name: 'Voyage de noces en Grèce',
      description: 'Deux semaines de rêve dans les Cyclades',
      price: '25000 CFA',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      store: 'Participation libre',
      priority: 'high',
      isCollective: true
    },
    {
      id: 4,
      category: 'house',
      name: 'Aspirateur robot',
      description: 'Pour nous simplifier la vie',
      price: '40000 CFA',
      image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      store: 'Darty',
      priority: 'medium',
      isCompleted: true
    },
    {
      id: 5,
      category: 'experiences',
      name: 'Cours de cuisine',
      description: 'Apprendre ensemble de nouvelles recettes',
      price: '12000 CFA',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      store: 'L\'Atelier des Chefs',
      priority: 'low'
    },
    {
      id: 6,
      category: 'house',
      name: 'Plantes d\'intérieur',
      description: 'Pour végétaliser notre nouveau chez-nous',
      price: '8000 CFA',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      store: 'Truffaut',
      priority: 'low'
    },
    {
      id: 7,
      category: 'money',
      name: 'Participation libre',
      description: 'Pour nous aider à concrétiser nos projets',
      price: 'Montant libre',
      image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      store: 'Virement bancaire',
      priority: 'medium',
      isMonetary: true
    },
    {
      id: 8,
      category: 'experiences',
      name: 'Shooting photo couple',
      description: 'Des souvenirs professionnels de notre bonheur',
      price: '30000 CFA',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      store: 'Photographe local',
      priority: 'medium'
    }
  ];

  // Charger les réservations depuis Firebase au démarrage
  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${FIREBASE_CONFIG.databaseURL}/reservations.json`);
      if (response.ok) {
        const data = await response.json();
        setReservedGifts(data || {});
      }
      setLoading(false);
    } catch (err) {
      console.error('Erreur de chargement:', err);
      setError('Impossible de charger les réservations. Mode démo activé.');
      setLoading(false);
    }
  };

  const handleReserve = async (giftId) => {
    const guestName = prompt('Entrez votre nom pour réserver ce cadeau:');
    if (!guestName || guestName.trim() === '') return;

    try {
      const reservationData = {
        guestName: guestName.trim(),
        timestamp: new Date().toISOString()
      };

      const response = await fetch(
        `${FIREBASE_CONFIG.databaseURL}/reservations/${giftId}.json`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reservationData)
        }
      );

      if (response.ok) {
        setReservedGifts(prev => ({
          ...prev,
          [giftId]: reservationData
        }));
        alert(`Cadeau réservé avec succès par ${guestName} !`);
      }
    } catch (err) {
      console.error('Erreur de réservation:', err);
      alert('Erreur lors de la réservation. Veuillez réessayer.');
    }
  };

  const handleUnreserve = async (giftId) => {
    const confirmation = confirm('Êtes-vous sûr de vouloir annuler cette réservation ?');
    if (!confirmation) return;

    try {
      const response = await fetch(
        `${FIREBASE_CONFIG.databaseURL}/reservations/${giftId}.json`,
        { method: 'DELETE' }
      );

      if (response.ok) {
        setReservedGifts(prev => {
          const updated = { ...prev };
          delete updated[giftId];
          return updated;
        });
        alert('Réservation annulée avec succès !');
      }
    } catch (err) {
      console.error('Erreur d\'annulation:', err);
      alert('Erreur lors de l\'annulation. Veuillez réessayer.');
    }
  };

  const isReserved = (giftId) => !!reservedGifts[giftId];
  const getReservedBy = (giftId) => reservedGifts[giftId]?.guestName;

  const filteredGifts = selectedCategory === 'all' 
    ? giftItems 
    : giftItems.filter(gift => gift.category === selectedCategory);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high': return 'Priorité haute';
      case 'medium': return 'Priorité moyenne';
      case 'low': return 'Priorité basse';
      default: return '';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des cadeaux...</p>
        </div>
      </div>
    );
  }

  return (
    <section id="gifts" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Alerte configuration Firebase */}
        {error && (
          <div className="mb-8 bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-yellow-800">
              <strong>Mode démo:</strong> {error}
              <br />
              <span className="text-xs mt-1 block">
                Pour activer la synchronisation en temps réel, configurez Firebase dans le code.
              </span>
            </div>
          </div>
        )}

        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-24"></div>
            <Gift className="w-8 h-8 mx-4 text-rose-400" />
            <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-24"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">
            Liste de Cadeaux
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Votre présence est le plus beau des cadeaux ! Si vous souhaitez néanmoins nous gâter, 
            voici quelques idées pour nous accompagner dans cette nouvelle aventure.
          </p>
        </div>

        {/* Message d'introduction */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-8 rounded-2xl border border-rose-100">
            <div className="flex items-start">
              <Heart className="w-8 h-8 text-rose-500 mr-4 mt-1 flex-shrink-0 fill-current" />
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Un petit mot des mariés</h3>
                <p className="text-gray-700 leading-relaxed">
                  Nous avons créé cette liste avec amour en pensant à notre future vie ensemble. 
                  Chaque cadeau, qu'il soit petit ou grand, participera à construire notre bonheur quotidien. 
                  Vous pouvez participer individuellement ou vous regrouper pour les cadeaux plus importants !
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filtres par catégorie */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {giftCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-rose-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-rose-50 border border-gray-200'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Grille des cadeaux */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGifts.map((gift) => (
            <div 
              key={gift.id} 
              className={`bg-white rounded-2xl shadow-lg border hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden ${
                gift.isCompleted ? 'opacity-75' : ''
              }`}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={gift.image} 
                  alt={gift.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Badge de priorité */}
                {gift.priority && !gift.isCompleted && !gift.isMonetary && !isReserved(gift.id) && (
                  <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(gift.priority)}`}>
                    {getPriorityText(gift.priority)}
                  </div>
                )}
                
                {/* Badge complété */}
                {gift.isCompleted && (
                  <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
                    <Check className="w-3 h-3 mr-1" />
                    Offert
                  </div>
                )}
                
                {/* Badge réservé */}
                {!gift.isCompleted && isReserved(gift.id) && (
                  <div className="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
                    <Check className="w-3 h-3 mr-1" />
                    Réservé
                  </div>
                )}
                
                {/* Badge collectif */}
                {gift.isCollective && !gift.isCompleted && (
                  <div className="absolute top-3 right-3 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
                    <Users className="w-3 h-3 mr-1" />
                    Collectif
                  </div>
                )}
              </div>

              {/* Contenu */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{gift.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{gift.description}</p>
                
                {/* Prix */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-bold text-rose-500">{gift.price}</span>
                  <span className="text-gray-500 text-sm">{gift.store}</span>
                </div>

                {/* Info réservation */}
                {isReserved(gift.id) && !gift.isCompleted && (
                  <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <p className="text-xs text-orange-700">
                      Réservé par <strong>{getReservedBy(gift.id)}</strong>
                    </p>
                  </div>
                )}

                {/* Bouton de réservation */}
                {!gift.isCompleted && (
                  <div className="mt-4">
                    {isReserved(gift.id) ? (
                      <button
                        onClick={() => handleUnreserve(gift.id)}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-300 flex items-center justify-center"
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Annuler la réservation
                      </button>
                    ) : (
                      <button
                        onClick={() => handleReserve(gift.id)}
                        className="w-full bg-rose-500 hover:bg-rose-600 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-300 flex items-center justify-center"
                      >
                        <Gift className="w-4 h-4 mr-2" />
                        Réserver ce cadeau
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Informations pratiques */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Coordonnées bancaires */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
            <CreditCard className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Participation financière</h3>
            <div className="text-gray-700 space-y-2">
              <p><strong>IBAN:</strong> FR76 1234 5678 9012 3456 78</p>
              <p><strong>BIC:</strong> AGRIFRPP123</p>
              <p><strong>Titulaire:</strong> Sarah & Thomas MARTIN</p>
              <p className="text-sm text-blue-600 mt-3">
                N'oubliez pas d'indiquer vos noms en référence du virement !
              </p>
            </div>
          </div>

          {/* Adresse de livraison */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
            <MapPin className="w-8 h-8 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Adresse de livraison</h3>
            <div className="text-gray-700 space-y-1">
              <p>Sarah & Thomas MARTIN</p>
              <p>15 rue des Amoureux</p>
              <p>75011 Paris</p>
              <p>France</p>
              <p className="text-sm text-green-600 mt-3">
                Disponibles 7j/7 pour réceptionner vos colis !
              </p>
            </div>
          </div>
        </div>

        {/* Message de remerciement */}
        <div className="mt-16 text-center">
          <div className="max-w-2xl mx-auto bg-gradient-to-r from-rose-500 to-pink-500 p-8 rounded-3xl text-white shadow-xl">
            <Heart className="w-12 h-12 mx-auto mb-4 fill-current" />
            <h3 className="text-2xl font-semibold mb-4">Merci du fond du cœur !</h3>
            <p className="text-rose-100 text-lg leading-relaxed">
              Chaque geste, chaque attention compte énormément pour nous. 
              Vous participez déjà à notre bonheur par votre simple présence à nos côtés.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GiftList;