import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface Book {
  title: string;
  author_name?: string[];
  readLink?: string;      // PDF direct ou clé Work
  cover_i?: number;
  downloadLink?: string;  // vrai PDF si disponible
  key?: string;           // clé Work Open Library
}

const Reader: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const book = location.state?.book as Book | undefined;
  const [darkMode, setDarkMode] = useState(true);

  if (!book) {
    return (
      <div style={styles.readerContainer}>
        <p>Livre non trouvé.</p>
        <button onClick={() => navigate(-1)} style={styles.btnBack}>
          ← Retour
        </button>
      </div>
    );
  }

  const isPDF = book.readLink?.endsWith(".pdf");

  // URL à afficher dans l'iframe
  const iframeUrl = isPDF
    ? book.readLink
    : book.key
    ? `https://openlibrary.org${book.key}`
    : undefined;

  return (
    <div
      style={{
        ...styles.readerContainer,
        backgroundColor: darkMode ? "#121212" : "#f4f4f4",
        color: darkMode ? "#fff" : "#000",
      }}
    >
      {/* Header */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>{book.title}</h1>
          {book.author_name && (
            <p style={styles.author}>{book.author_name.join(", ")}</p>
          )}
        </div>
        <div style={styles.headerButtons}>
          <button onClick={() => setDarkMode(!darkMode)} style={styles.modeBtn}>
            {darkMode ? "☀️ Jour" : "🌙 Nuit"}
          </button>
          <button onClick={() => navigate(-1)} style={styles.btnBack}>
            ← Retour
          </button>
          {book.downloadLink && (
            <button
              onClick={() => window.open(book.downloadLink, "_blank")}
              style={styles.downloadBtn}
            >
              Télécharger
            </button>
          )}
        </div>
      </header>

      {/* Lecteur */}
      {iframeUrl ? (
        <iframe
          src={iframeUrl}
          title={book.title}
          frameBorder="0"
          allowFullScreen
          style={styles.iframe}
        />
      ) : (
        <p style={styles.noLink}>
          Ce livre n'est pas disponible pour la lecture en ligne.
        </p>
      )}
    </div>
  );
};

export default Reader;

// Styles inline
const styles: { [key: string]: React.CSSProperties } = {
  readerContainer: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    width: "100%",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    borderBottom: "1px solid #333",
    flexWrap: "wrap",
    gap: "1rem",
  },
  title: { margin: 0, fontSize: "1.8rem" },
  author: { margin: 0, fontSize: "1rem", color: "#aaa" },
  headerButtons: { display: "flex", gap: "1rem", flexWrap: "wrap" },
  btnBack: {
    padding: "0.5rem 1rem",
    fontSize: "1rem",
    cursor: "pointer",
    borderRadius: 5,
    border: "none",
    backgroundColor: "#ff3b3b",
    color: "#fff",
  },
  modeBtn: {
    padding: "0.5rem 1rem",
    fontSize: "1rem",
    cursor: "pointer",
    borderRadius: 5,
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
  },
  downloadBtn: {
    padding: "0.5rem 1rem",
    fontSize: "1rem",
    cursor: "pointer",
    borderRadius: 5,
    border: "none",
    backgroundColor: "#28a745",
    color: "#fff",
  },
  iframe: { flex: 1, width: "100%", border: "none" },
  noLink: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "1.2rem",
    padding: "2rem",
    textAlign: "center",
  },
};
