import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface BookDetails {
  title: string;
  description?: string | { value: string };
  authors?: { name: string }[];
  subjects?: string[];
  first_publish_year?: number;
  covers?: number[];
}

const BookDetail: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const book = location.state?.book as { key?: string } | undefined;
  const [details, setDetails] = useState<BookDetails | null>(null);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!book?.key) return;
      const res = await fetch(`https://openlibrary.org${book.key}.json`);
      const data = await res.json();
      setDetails(data);
    };
    fetchDetails();
  }, [book]);

  const coverUrl = details?.covers?.[0]
    ? `https://covers.openlibrary.org/b/id/${details.covers[0]}-L.jpg`
    : undefined;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#0d0d0d" : "#f9f9f9",
        color: darkMode ? "#fff" : "#000",
        padding: "2rem",
        transition: "0.3s",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => navigate(-1)} style={{ padding: "0.5rem 1rem", borderRadius: 8, border: "none", cursor: "pointer" }}>
          ← Retour
        </button>
        <button onClick={() => setDarkMode(!darkMode)} style={{ padding: "0.5rem 1rem", borderRadius: 8, border: "none", cursor: "pointer" }}>
          {darkMode ? "☀️ Jour" : "🌙 Nuit"}
        </button>
      </div>

      {!details ? (
        <div style={{ marginTop: "4rem", textAlign: "center", fontSize: "1.2rem", opacity: 0.8 }}>
          <div className="skeleton shimmer" style={{ width: "60%", height: 300, margin: "0 auto", borderRadius: 16 }} />
          <p className="skeleton shimmer" style={{ width: "40%", height: 24, margin: "1rem auto" }} />
          <p className="skeleton shimmer" style={{ width: "50%", height: 20, margin: "0.5rem auto" }} />
        </div>
      ) : (
        <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {coverUrl && (
            <img src={coverUrl} alt={details.title} style={{ width: "100%", maxWidth: 300, borderRadius: 16, margin: "0 auto" }} />
          )}
          <h1 style={{ textAlign: "center", fontSize: "2rem" }}>{details.title}</h1>
          {details.authors && <p style={{ textAlign: "center", opacity: 0.8 }}>{details.authors.map(a => a.name).join(", ")}</p>}
          {details.subjects && (
            <p style={{ textAlign: "center", fontSize: "0.9rem", opacity: 0.7 }}>
              {details.subjects.slice(0, 5).join(" · ")}
            </p>
          )}
          {details.first_publish_year && (
            <p style={{ textAlign: "center", fontSize: "0.85rem", opacity: 0.6 }}>
              Première publication : {details.first_publish_year}
            </p>
          )}
          <p style={{ marginTop: "1rem", lineHeight: 1.6 }}>
            {typeof details.description === "string"
              ? details.description
              : details.description?.value || "Aucune description disponible."}
          </p>
          <div style={{ marginTop: "2rem", display: "flex", justifyContent: "space-between" }}>
            <button style={{ padding: "0.7rem 1.2rem", borderRadius: 12, border: "none", cursor: "pointer" }}>
              ← Livre précédent
            </button>
            <button style={{ padding: "0.7rem 1.2rem", borderRadius: 12, border: "none", cursor: "pointer" }}>
              Livre suivant →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookDetail;
