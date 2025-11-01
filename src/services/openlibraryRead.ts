// src/services/openlibraryRead.ts
import axios from "axios";

const OPEN_LIBRARY_BASE = "https://openlibrary.org";

interface EbookFormat {
  pdf?: { url: string }; // vrai PDF
  epub?: { url: string };
}

interface WorkDetails {
  title?: string;
  ebooks?: { formats: EbookFormat }[];
}

/**
 * Récupère TOUTES les infos ebooks + PDF possibles
 */
export const getReadableLink = async (workKey: string): Promise<string | null> => {
  try {
    const res = await axios.get<WorkDetails>(`${OPEN_LIBRARY_BASE}${workKey}.json`);
    const ebook = res.data.ebooks?.[0]?.formats;

    // ✅ si PDF direct → priorité
    if (ebook?.pdf?.url) return ebook.pdf.url;

    // ✅ Fallback → page officielle OpenLibrary en mode lecture
    return `${OPEN_LIBRARY_BASE}${workKey}/reading`;
  } catch (e) {
    console.error("Erreur lecture OpenLibrary:", e);
    return null;
  }
};

/**
 * Récupère *uniquement* un lien PDF réel si disponible
 */
export const getDownloadablePDF = async (workKey: string): Promise<string | null> => {
  try {
    const res = await axios.get<WorkDetails>(`${OPEN_LIBRARY_BASE}${workKey}.json`);
    return res.data.ebooks?.[0]?.formats?.pdf?.url || null; // PDF ou rien
  } catch (e) {
    console.error("Erreur PDF OpenLibrary:", e);
    return null;
  }
};
