import React from "react";

interface BookCardProps {
  book: {
    title: string;
    author_name?: string[];
    cover_i?: number;
  };
}

export function BookCard({ book }: BookCardProps) {
  // URL de la couverture (placeholder si non disponible)
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "/placeholder.jpg";

  const author = book.author_name ? book.author_name.join(", ") : "Auteur inconnu";

  return (
    <div className="book-card rounded-xl shadow-lg p-4 bg-white dark:bg-gray-800 flex flex-col items-center text-center transform transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <img
        src={coverUrl}
        alt={book.title}
        className="w-32 h-48 sm:w-40 sm:h-56 md:w-44 md:h-60 object-cover rounded-lg mb-4 transition-transform duration-300 hover:scale-105"
      />
      <h3 className="font-semibold text-lg md:text-xl mb-1 text-gray-900 dark:text-gray-100">{book.title}</h3>
      <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mb-3">{author}</p>
      <div className="flex gap-2">
        <button className="px-3 py-1 rounded-lg bg-blue-600 text-white text-sm md:text-base hover:bg-blue-700 transition">
          Lire
        </button>
        <button className="px-3 py-1 rounded-lg bg-orange-500 text-white text-sm md:text-base hover:bg-orange-600 transition">
          Télécharger
        </button>
      </div>
    </div>
  );
}
