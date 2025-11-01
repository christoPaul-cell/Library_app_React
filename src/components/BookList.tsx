import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getBookCover } from "../services/openlibrary"; // juste pour les images
import { getReadableLink, getDownloadablePDF } from "../services/openlibraryRead";

interface Book {
  title: string;
  author_name?: string[];
  cover_i?: number;
  key?: string; // clé OpenLibrary : "/works/OLxxxxW"
}

interface BookWithLinks extends Book {
  readLink?: string; // lien lecture WebReader ou PDF
  downloadLink?: string; // vrai PDF si disponible
}

interface BookListProps {
  books: Book[];
}

export const BookList: React.FC<BookListProps> = ({ books }) => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [booksWithLinks, setBooksWithLinks] = useState<BookWithLinks[]>([]);

  const toggleFavorite = (bookKey: string) => {
    setFavorites((prev) =>
      prev.includes(bookKey)
        ? prev.filter((k) => k !== bookKey)
        : [...prev, bookKey]
    );
  };

  useEffect(() => {
    const fetchLinks = async () => {
      const updatedBooks: BookWithLinks[] = [];

      for (const book of books) {
        if (!book.key) {
          updatedBooks.push({ ...book });
          continue;
        }

        const readLink = await getReadableLink(book.key);
        const downloadLink = await getDownloadablePDF(book.key);

        updatedBooks.push({ ...book, readLink: readLink || undefined, downloadLink: downloadLink || undefined });
      }

      setBooksWithLinks(updatedBooks);
    };

    fetchLinks();
  }, [books]);

  if (!books || books.length === 0) {
    return <p className="no-books text-center mt-10 text-gray-500">Aucun livre trouvé.</p>;
  }

  return (
    <div className="book-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
      {booksWithLinks.map((book) => {
        const coverUrl = getBookCover(book.cover_i, "L");
        const bookKey = book.key || book.title;
        const isFavorite = favorites.includes(bookKey);

        return (
          <div key={bookKey} className="book-card bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">

            <img
              src={coverUrl}
              alt={book.title}
              className="book-cover w-full h-64 object-cover cursor-pointer"
              onClick={() => navigate(`/book/${bookKey}`, { state: { book } })}
            />

            <div className="p-4 flex flex-col justify-between h-48">
              <div className="book-info">
                <h3 className="font-semibold text-lg">{book.title}</h3>
                {book.author_name && (
                  <p className="text-gray-600 text-sm">{book.author_name.join(", ")}</p>
                )}
              </div>

              <div className="book-actions mt-4 flex items-center justify-between">
                <button
                  className="btn-read px-3 py-1 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700 transition"
                  onClick={() => navigate("/reader", { state: { book } })}
                >
                  Lire
                </button>

                {book.downloadLink && (
                  <button
                    className="btn-download px-3 py-1 rounded-md bg-green-600 text-white text-sm hover:bg-green-700 transition"
                    onClick={() => window.open(book.downloadLink, "_blank")}
                  >
                    Télécharger
                  </button>
                )}

                <span
                  className={`favorite-star cursor-pointer text-xl ${isFavorite ? "text-yellow-400" : "text-gray-300"} hover:text-yellow-400 transition`}
                  onClick={() => toggleFavorite(bookKey)}
                >
                  ★
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
