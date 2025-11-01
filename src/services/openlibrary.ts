// src/services/openLibrary.ts
import axios from "axios";

const OPEN_LIBRARY_BASE = "https://openlibrary.org";

export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
  first_publish_year?: number;
}

export interface BookDetails {
  title: string;
  description?: string | { value: string };
  authors?: { author: { key: string } }[];
  covers?: number[];
  ebooks?: { formats: { pdf?: { url: string } } }[];
}

/**
 * Recherche des livres depuis Open Library par mot clé
 */
export const searchBooks = async (query: string): Promise<Book[]> => {
  const res = await axios.get<{ docs: Book[] }>(`${OPEN_LIBRARY_BASE}/search.json?title=${query}`);
  return (res.data.docs ?? []).slice(0, 20); // on limite pour performance
};

/**
 * Récupère les détails d’un livre via son ID (example: /works/OL12345W)
 */
export const getBookDetails = async (workKey: string): Promise<BookDetails> => {
  const res = await axios.get<BookDetails>(`${OPEN_LIBRARY_BASE}${workKey}.json`);
  return res.data;
};

/**
 * Construit une cover propre (image de livre)
 */
export const getBookCover = (coverId?: number, size: "S" | "M" | "L" = "M") => {
  if (!coverId) return "/placeholder-book.jpg"; // image fallback si pas trouvé
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
};

/**
 * Extrait l’URL de téléchargement si Open Library la fournit
 */
export const getBookDownloadUrl = (details: BookDetails): string | null => {
  try {
    return details.ebooks?.[0]?.formats?.pdf?.url || null;
  } catch {
    return null;
  }
};
