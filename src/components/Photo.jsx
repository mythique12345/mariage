// src/components/Photo.jsx
export default function Photo({ src, alt, caption }) {
  return (
    <div className="break-inside-avoid rounded-2xl overflow-hidden shadow-lg hover:scale-105 transform transition duration-300">
      <img src={src} alt={alt} className="w-full object-cover" />
      {caption && (
        <div className="p-3 bg-white text-gray-700 text-sm text-center">{caption}</div>
      )}
    </div>
  );
}
