import { useState } from "react";
import { Heart, Calendar, Camera, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function MarriageModal() {
  const [isMarriageCompleted, setIsMarriageCompleted] = useState(false);

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-6 relative mx-auto mt-12"
    >
      {/* Toggle Button */}
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setIsMarriageCompleted(!isMarriageCompleted)}
          className="px-3 py-1 bg-pink-500 hover:bg-pink-600 text-white text-sm rounded-full shadow-md transition"
        >
          {isMarriageCompleted ? "← Avant mariage" : "Après mariage →"}
        </button>
      </div>

      {/* --- AVANT le mariage --- */}
      {!isMarriageCompleted ? (
        <div className="text-center space-y-6">
          <h2 className="text-2xl font-bold text-pink-600">
            ⏳ Patience... Le grand jour arrive !
          </h2>
          <p className="text-gray-600">
            Rendez-vous après le{" "}
            <span className="font-semibold text-pink-500">15 juin 2024</span>
          </p>

          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center bg-gradient-to-tr from-pink-200 to-pink-400 p-4 rounded-xl shadow-md">
              <Users className="text-white w-8 h-8 mb-2" />
              <span className="text-white font-semibold">Coutume</span>
            </div>
            <div className="flex flex-col items-center bg-gradient-to-tr from-indigo-200 to-indigo-400 p-4 rounded-xl shadow-md">
              <Calendar className="text-white w-8 h-8 mb-2" />
              <span className="text-white font-semibold">Civil</span>
            </div>
            <div className="flex flex-col items-center bg-gradient-to-tr from-purple-200 to-purple-400 p-4 rounded-xl shadow-md">
              <Heart className="text-white w-8 h-8 mb-2" />
              <span className="text-white font-semibold">Soirée</span>
            </div>
          </div>
        </div>
      ) : (
        /* --- APRÈS le mariage --- */
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-pink-600 text-center">
            📸 Revivez les plus beaux moments !
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { name: "Coutume", count: 120, color: "from-pink-400 to-pink-600" },
              { name: "Civil", count: 80, color: "from-indigo-400 to-indigo-600" },
              { name: "Soirée", count: 150, color: "from-purple-400 to-purple-600" },
            ].map((album, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className={`cursor-pointer bg-gradient-to-tr ${album.color} rounded-xl p-4 shadow-lg text-white flex flex-col items-center`}
              >
                <Camera className="w-8 h-8 mb-2" />
                <span className="font-bold">{album.name}</span>
                <span className="text-sm opacity-80">{album.count} photos</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
