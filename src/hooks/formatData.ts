// src/hooks/formatData.ts
import type { Book } from "./useFetchBooks";
import axios from "axios";

/**
 * Type interne pour les données brutes d'Open Library
 */
interface RawBook {
  key?: string;
  cover_edition_key?: string;
  edition_key?: string[];
  title?: string;
  author_name?: string[];
  authors?: { name: string }[];
  cover_i?: number;
  covers?: number[];
  ebooks?: { formats?: { pdf?: { url: string } } }[];
}

/**
 * Formate les données brutes d'Open Library pour l'UI
 * @param rawBooks - Tableau de données brutes
 * @returns Tableau de Book typé
 */
export const formatBookData = async (rawBooks: RawBook[]): Promise<Book[]> => {
  return Promise.all(
    rawBooks.map(async (b, index) => {
      // Générer un key unique
      const key = b.key || b.cover_edition_key || b.edition_key?.[0] || `book-${index}`;

      // Titre
      const title = b.title ?? "Titre inconnu";

      // Auteurs
      const authors = b.author_name ?? b.authors?.map((a) => a.name) ?? [];

      // Récupérer le cover_id pour construire coverUrl
      const coverId = b.cover_i ?? b.covers?.[0];
      const coverUrl = coverId
        ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
        : "/placeholder-book.jpg"; // fallback si pas de cover

      // Récupération du PDF si disponible
      let downloadLink: string | undefined;
      try {
        if (b.key) {
          const res = await axios.get<{ ebooks?: { formats?: { pdf?: { url: string } } }[] }>(
            `https://openlibrary.org${b.key}.json`
          );
          const ebooks = res.data.ebooks;
          if (ebooks && ebooks[0]?.formats?.pdf?.url) {
            downloadLink = ebooks[0].formats.pdf.url;
          }
        }
      } catch {
        downloadLink = undefined;
      }

      // Lien de lecture : PDF si disponible sinon WebReader OpenLibrary
      const readLink = downloadLink ? downloadLink : `/books${b.key ?? key}/reading`;

      return {
        key,
        title,
        author_name: authors,
        cover_i: coverId,
        coverUrl,
        readLink,
        downloadLink,
      };
    })
  );
};
