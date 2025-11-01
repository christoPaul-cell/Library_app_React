import { useState, useEffect } from "react";
import axios from "axios";
import { formatBookData } from "./formatData";

interface UseFetchBooksProps {
  type: "subject" | "search";
  query: string;
  limit?: number;
  page?: number;
}

// Structure finale pour l'affichage
export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  readLink?: string;      // Lien lecture PDF ou OpenLibrary
  downloadLink?: string;  // PDF si disponible
  coverUrl: string;       // URL de couverture ou placeholder
}

// Type pour les données brutes venant de l'API
interface RawBookWithCover extends Record<string, unknown> {
  key?: string;
  title?: string;
  author_name?: string[];
  cover_i?: number;
  cover_id?: number;
  first_publish_year?: number;
  covers?: number[];
  ebooks?: { formats?: { pdf?: { url: string } } }[];
}

/**
 * Retourne l'URL de couverture à partir de l'ID Open Library
 */
const getCoverUrl = (book: RawBookWithCover, size: "S" | "M" | "L" = "L") => {
  const coverId = book.cover_i ?? book.cover_id ?? book.covers?.[0];
  return coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
    : "/placeholder-book.jpg";
};

export const useFetchBooks = ({
  type,
  query,
  limit = 20,
  page = 1,
}: UseFetchBooksProps) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);

      try {
        const url =
          type === "search"
            ? `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
            : `https://openlibrary.org/subjects/${encodeURIComponent(query)}.json?limit=${limit}&offset=${(page - 1) * limit}`;

        const res = await axios.get(url);

        // Récupérer la liste brute de livres
        const docs: RawBookWithCover[] = (type === "search" ? res.data.docs : res.data.works) ?? [];

        // Total de résultats
        const totalResults: number = res.data.numFound ?? res.data.work_count ?? docs.length;
        setTotal(totalResults);

        // Formater les livres et ajouter readLink, downloadLink et coverUrl
        const formattedBooksRaw = await formatBookData(docs);

        const formattedBooks: Book[] = formattedBooksRaw.map((b, idx) => {
          const coverUrl = getCoverUrl(docs[idx], "L");
          return {
            ...b,
            coverUrl,
          };
        });

        setBooks(formattedBooks);
      } catch (err: unknown) {
        console.error(err);
        setError("Impossible de récupérer les livres. Vérifiez votre connexion ou réessayez plus tard.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [type, query, limit, page]);

  return { books, loading, error, total };
};
