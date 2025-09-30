// src/pages/MarriageGalleryPage.jsx
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function MarriageGalleryPage() {
  const albums = {
    Coutume: ["/images/cou1.jpg", "/images/cou2.jpg", "/public/images/coutume.jpg", "/public/images/im22.jpg"],
    Civil: ["/public/images/ima1.jpg", "/images/ima5.jpg", "/public/images/imi1.jpg", "/public/images/imo.jpg"],
    Soirée: ["/images/soi1.jpg", "/images/soi2.jpg", "/images/soi3.jpg", "/images/soi4.jpg"],
  };

  // Paramètres du carrousel
  const settings = {
    centerMode: true,
    centerPadding: "60px",
    slidesToShow: 3,
    infinite: true,
    speed: 500,
    focusOnSelect: true,
    arrows: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3, centerPadding: "40px" } },
      { breakpoint: 768, settings: { slidesToShow: 1, centerPadding: "20px" } },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-20">
      <h1 className="text-4xl font-bold text-center text-pink-600 mb-12">
        📸 Photos du Mariage
      </h1>

      {Object.keys(albums).map((albumName) => (
        <div key={albumName} className="flex flex-col items-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6 border-b-2 border-pink-200 pb-2 text-center w-full">
            {albumName} <span className="text-sm text-gray-500 ml-2">({albums[albumName].length} photos)</span>
          </h2>

          <div className="w-full">
            <Slider {...settings}>
              {albums[albumName].map((photo, index) => (
                <div key={index} className="px-2">
                  <div className="relative overflow-hidden rounded-xl shadow-lg transform transition-transform duration-500 hover:scale-105">
                    <img
                      src={photo}
                      alt={`Photo ${index + 1} de l'album ${albumName}`}
                      className="w-full h-64 object-cover rounded-xl"
                    />
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      ))}
    </div>
  );
}
