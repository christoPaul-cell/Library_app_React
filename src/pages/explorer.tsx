import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFetchBooks, type Book } from "../hooks/useFetchBooks";
import Navbar from "../components/navbar";
import { getReadableLink, getDownloadablePDF } from "../services/openlibraryRead";
import "../index.css";
import "../App.css";

const categories = [
  "science_fiction",
  "romance",
  "fantasy",
  "mystery",
  "history",
  "art",
  "technology",
];

interface BookWithLinks extends Book {
  readLink?: string;
  downloadLink?: string;
}

const Explorer: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]);
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [currentBooks, setCurrentBooks] = useState<BookWithLinks[]>([]);

  const { books, loading, error, total } = useFetchBooks({
    type: "subject",
    query: selectedCategory,
    limit: 20,
    page: 1,
  });

  // Ajouter readLink et downloadLink à chaque livre
  useEffect(() => {
    const fetchLinks = async () => {
      const updatedBooks: BookWithLinks[] = await Promise.all(
        books.map(async (book) => {
          const readLinkRaw = book.key ? await getReadableLink(book.key) : undefined;
          const downloadLinkRaw = book.key ? await getDownloadablePDF(book.key) : undefined;

          return {
            ...book,
            readLink: readLinkRaw || `/books${book.key ?? book.title}/reading`,
            downloadLink: downloadLinkRaw || undefined,
          };
        })
      );
      setCurrentBooks(updatedBooks);
    };

    if (books.length > 0) fetchLinks();
    else setCurrentBooks([]);
  }, [books]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <div className={`${theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"} min-h-screen transition-colors duration-300`}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <div className="explorer-container p-4 font-sans max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Explorer les Livres</h1>

        {/* Categories */}
        <div className="categories flex flex-wrap gap-3 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full border transition ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white border-blue-600"
                  : theme === "dark"
                  ? "bg-gray-800 text-gray-200 border-gray-700 hover:bg-gray-700"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-blue-100"
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.replace("_", " ")}
            </button>
          ))}
        </div>

        {/* Loading / Error / No Books */}
        {loading && <p className="text-gray-500 text-center my-6">Chargement des livres...</p>}
        {error && <p className="text-red-500 text-center my-6">{error}</p>}
        {!loading && !error && currentBooks.length === 0 && (
          <p className="text-gray-500 text-center my-6">Aucun livre trouvé dans cette catégorie.</p>
        )}

        {/* Grid des livres */}
        <div className="books-grid grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {currentBooks.map((book) => (
            <div
              key={book.key}
              className={`book-card rounded-xl shadow-md hover:shadow-xl transition overflow-hidden flex flex-col ${
                theme === "dark" ? "bg-gray-800" : "bg-white"
              }`}
            >
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-64 object-cover cursor-pointer transform transition-transform hover:scale-105"
                onClick={() => navigate(`/book/${book.key}`, { state: { book } })}
              />

              <div className="p-4 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-semibold text-lg">{book.title}</h3>
                  {book.author_name && (
                    <p className="text-gray-400 text-sm">{book.author_name.join(", ")}</p>
                  )}
                </div>
                <div className="flex items-center justify-between mt-4">
                  <button
                    className="px-3 py-1 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700 transition"
                    onClick={() => navigate("/reader", { state: { book } })}
                  >
                    Lire
                  </button>
                  {book.downloadLink && (
                    <button
                      className="px-3 py-1 rounded-md bg-green-600 text-white text-sm hover:bg-green-700 transition"
                      onClick={() => window.open(book.downloadLink, "_blank")}
                    >
                      Télécharger
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {!loading && !error && currentBooks.length > 0 && (
          <p className="mt-6 text-gray-500 text-sm text-center">
            {total} livres trouvés dans la catégorie "{selectedCategory.replace("_", " ")}".
          </p>
        )}
      </div>
    </div>
  );
};

export default Explorer;
