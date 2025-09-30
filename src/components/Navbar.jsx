import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, Calendar, Users, Camera, Gift } from 'lucide-react';

const WeddingNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Détecter le scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Gérer le défilement vers une ancre lorsque le hachage change
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Ferme le menu mobile après le défilement
        setIsOpen(false); 
      }
    }
  }, [location]);

  const menuItems = [
    { name: 'Accueil', href: '/', icon: Heart },
    { name: 'Notre Histoire', href: '/#story', icon: Users },
    { name: 'Cérémonie', href: '/#ceremony', icon: Calendar },
    { name: 'Nos clichés', href: '/#gallery', icon: Camera },
    { name: 'Cadeaux', href: '/#gifts', icon: Gift },
    { name: 'Photos du mariage', href: '/marriage-gallery', icon: Camera },
    //<Link to="/marriage-gallery">Photos du mariage</Link>
  ];
  

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link
                to="/"
                className={`text-2xl md:text-3xl font-serif font-light transition-colors duration-300 ${
                  scrolled ? 'text-gray-800' : 'text-white'
                }`}
                onClick={() => setIsOpen(false)}
              >
                S <Heart className={`inline w-5 h-5 mx-1 ${scrolled ? 'text-rose-500' : 'text-rose-300'} fill-current`} /> T
              </Link>
            </div>

            {/* Menu Desktop */}
            <div className="hidden md:block">
              <ul className="ml-10 flex items-baseline space-x-8">
                {menuItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={`px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 ${
                        scrolled
                          ? 'text-gray-700 hover:text-rose-500'
                          : 'text-white hover:text-rose-300'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button Desktop */}
            <div className="hidden md:block">
              <Link
                to="/#rsvp"
                className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 shadow-lg"
              >
                RSVP
              </Link>
            </div>

            {/* Menu Mobile Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-md transition-colors duration-300 ${
                  scrolled ? 'text-gray-700 hover:text-rose-500' : 'text-white hover:text-rose-300'
                }`}
                aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Menu Mobile */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-lg">
            <ul className="px-2 pt-2 pb-3 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center px-3 py-3 text-base font-medium text-gray-700 hover:text-rose-500 hover:bg-rose-50 rounded-md transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 mr-3" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}

              {/* CTA Button Mobile */}
              <li className="px-3 pt-3">
                <Link
                  to="/#rsvp"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-rose-500 hover:bg-rose-600 text-white px-4 py-3 rounded-full text-base font-medium transition-all duration-300"
                >
                  Confirmer ma présence
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Spacer pour le contenu */}
      <div className="h-16 md:h-20"></div>
    </>
  );
};

export default WeddingNavbar;