import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import { BookList } from "../components/BookList";
import { Loader } from "../components/Loader";
import { ErrorMessage } from "../components/ErrorMessage";
import { searchBooks } from "../services/openlibrary";
import Navbar from "../components/navbar";
import "../index.css";
import "../App.css"



interface Book {
  title: string;
  author_name?: string[];
  cover_i?: number;
  key?: string;
}

export default function Home() {
  const [query, setQuery] = useState<string>("");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored === "dark" || stored === "light" ? stored : prefersDark ? "dark" : "light";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  const handleToggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const results: Book[] = await searchBooks(query);
      setBooks(results);
    } catch {
      setError("Une erreur est survenue lors de la recherche.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="max-w-5xl mx-auto px-6 pt-28 pb-12 text-center space-y-6">
        <header className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
            📚 My Library Explorer
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Recherchez, découvrez et téléchargez des livres — Sans perdre votre temps.
          </p>
        </header>

        <div className="mx-auto w-full max-w-lg">
          <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />
        </div>

        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}

        <section className="pt-4">
          {!loading && !error && <BookList books={books} />}
        </section>
      </main>
    </div>
  );
}
