import { useState } from 'react';
import { Check, X, Users, Mail, Phone, MessageCircle, Heart, Calendar, MapPin, Utensils, Music } from 'lucide-react';

const RSVPComponent = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    attendance: '',
    guestCount: 1,
    dietaryRequirements: '',
    musicRequests: '',
    message: '',
    ceremonyOnly: false,
    reception: false,
    dancing: false
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Effacer l'erreur quand l'utilisateur tape
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'Prénom requis';
    if (!formData.lastName.trim()) newErrors.lastName = 'Nom requis';
    if (!formData.email.trim()) newErrors.email = 'Email requis';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email invalide';
    if (!formData.attendance) newErrors.attendance = 'Merci de confirmer votre présence';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Ici, vous ajouteriez l'envoi des données vers votre backend
      console.log('Données RSVP:', formData);
      setIsSubmitted(true);
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      attendance: '',
      guestCount: 1,
      dietaryRequirements: '',
      musicRequests: '',
      message: '',
      ceremonyOnly: false,
      reception: false,
      dancing: false
    });
  };

  if (isSubmitted) {
    return (
      <section id="rsvp" className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-white/50">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="text-3xl font-serif text-gray-800 mb-4">
              Merci pour votre réponse !
            </h2>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {formData.attendance === 'yes' 
                ? `Nous sommes ravis que vous puissiez être présent${formData.guestCount > 1 ? 's' : ''} pour notre grand jour ! 
                   Vous recevrez bientôt un email de confirmation avec tous les détails pratiques.`
                : 'Nous comprenons et vous remercions de nous avoir prévenus. Vous serez dans nos pensées ce jour-là.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={resetForm}
                className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
              >
                Modifier ma réponse
              </button>
              
              <a 
                href="#home"
                className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-3 rounded-full font-medium border border-gray-200 transition-all duration-300 hover:scale-105"
              >
                Retour à l'accueil
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-24"></div>
            <Heart className="w-8 h-8 mx-4 text-rose-400 fill-current" />
            <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-24"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">
            Confirmez votre présence
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Votre présence est le plus beau cadeau que vous puissiez nous offrir. 
            Merci de confirmer avant le <strong>1er décembre 2024</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Informations rapides */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50">
              <Calendar className="w-8 h-8 text-rose-500 mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Date & Heure</h3>
              <p className="text-gray-600">
                Samedi 15 Décembre 2024<br />
                à partir de 14h00
              </p>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50">
              <MapPin className="w-8 h-8 text-purple-500 mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Lieu</h3>
              <p className="text-gray-600">
                Château de Versailles<br />
                78000 Versailles
              </p>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50">
              <Phone className="w-8 h-8 text-pink-500 mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Contact</h3>
              <p className="text-gray-600">
                Pour toute question :<br />
                06 12 34 56 78<br />
                mariage@sarah-thomas.fr
              </p>
            </div>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50">
              
              {/* Informations personnelles */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                  <Users className="w-5 h-5 mr-2 text-rose-500" />
                  Vos informations
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Prénom *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent ${errors.firstName ? 'border-red-500' : 'border-gray-200'}`}
                      placeholder="Votre prénom"
                    />
                    {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Nom *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent ${errors.lastName ? 'border-red-500' : 'border-gray-200'}`}
                      placeholder="Votre nom"
                    />
                    {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
                      placeholder="votre@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Téléphone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 transition-all duration-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                      placeholder="06 12 34 56 78"
                    />
                  </div>
                </div>
              </div>

              {/* Confirmation de présence */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Confirmez-vous votre présence ? *</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${formData.attendance === 'yes' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300'}`}>
                    <input
                      type="radio"
                      name="attendance"
                      value="yes"
                      checked={formData.attendance === 'yes'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <Check className="w-6 h-6 text-green-500 mr-3" />
                    <span className="text-gray-800 font-medium">Oui, je serai présent(e)</span>
                  </label>
                  
                  <label className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${formData.attendance === 'no' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-red-300'}`}>
                    <input
                      type="radio"
                      name="attendance"
                      value="no"
                      checked={formData.attendance === 'no'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <X className="w-6 h-6 text-red-500 mr-3" />
                    <span className="text-gray-800 font-medium">Non, je ne pourrai pas venir</span>
                  </label>
                </div>
                
                {errors.attendance && <p className="text-red-500 text-sm mt-2">{errors.attendance}</p>}
              </div>

              {/* Options supplémentaires si présent */}
              {formData.attendance === 'yes' && (
                <div className="mb-8 space-y-6">
                  
                  {/* Nombre d'invités */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Nombre de personnes</label>
                    <select
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 transition-all duration-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    >
                      <option value={1}>1 personne</option>
                      <option value={2}>2 personnes</option>
                      <option value={3}>3 personnes</option>
                      <option value={4}>4 personnes</option>
                    </select>
                  </div>

                  {/* Régime alimentaire */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2 flex items-center">
                      <Utensils className="w-4 h-4 mr-2" />
                      Régimes alimentaires particuliers
                    </label>
                    <textarea
                      name="dietaryRequirements"
                      value={formData.dietaryRequirements}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 transition-all duration-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                      placeholder="Végétarien, allergies, etc..."
                    />
                  </div>

                  {/* Demandes musicales */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2 flex items-center">
                      <Music className="w-4 h-4 mr-2" />
                      Suggestions musicales pour la soirée
                    </label>
                    <input
                      type="text"
                      name="musicRequests"
                      value={formData.musicRequests}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 transition-all duration-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                      placeholder="Vos chansons préférées..."
                    />
                  </div>
                </div>
              )}

              {/* Message personnalisé */}
              <div className="mb-8">
                <label className="block text-gray-700 font-medium mb-2 flex items-center">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message pour les mariés
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 transition-all duration-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  placeholder="Vos vœux, conseils ou anecdotes..."
                />
                </div>

                {/* Bouton de soumission */}
                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                    Confirmer ma réponse
                    </button>
                </div>
            </div>
            </div>
        </div>
        </section>
    );
    };

    export default RSVPComponent;