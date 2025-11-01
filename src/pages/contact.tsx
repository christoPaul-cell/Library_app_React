// src/pages/Contact.tsx
import React, { useState, useEffect } from "react";
import Navbar from "../components/navbar";
import { toast, Toaster } from "react-hot-toast";
import { FaUser, FaEnvelope, FaCommentDots, FaArrowUp } from "react-icons/fa"; // Icons
import "../index.css";
import "../App.css";

const Contact: React.FC = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  // Scroll-to-top logic
  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !message) {
      toast.error("Veuillez remplir tous les champs !");
      return;
    }

    setLoading(true);
    try {
      // Simulate sending message
      await new Promise((res) => setTimeout(res, 1500));
      toast.success("Message envoyé avec succès !");
      setName("");
      setEmail("");
      setMessage("");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      toast.error("Erreur lors de l'envoi, réessayez plus tard.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={theme === "dark" ? "dark bg-gray-900 text-white min-h-screen transition-colors duration-300" : "bg-gray-100 text-gray-900 min-h-screen transition-colors duration-300"}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-6 text-center">Contactez-nous</h1>

        <p className="mb-6 text-center text-gray-500 dark:text-gray-300">
          Nous serions ravis de recevoir vos questions ou suggestions.
        </p>

        <form onSubmit={handleSubmit} className="contact-form bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 flex flex-col gap-4">
          <label className="flex flex-col relative">
            <span className="flex items-center gap-2"><FaUser /> Nom</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 pl-10 p-3 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="Votre nom complet"
              required
            />
            <FaUser className="absolute left-3 top-[38px] text-gray-400 dark:text-gray-300" />
          </label>

          <label className="flex flex-col relative">
            <span className="flex items-center gap-2"><FaEnvelope /> Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 pl-10 p-3 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="Votre adresse email"
              required
            />
            <FaEnvelope className="absolute left-3 top-[38px] text-gray-400 dark:text-gray-300" />
          </label>

          <label className="flex flex-col relative">
            <span className="flex items-center gap-2"><FaCommentDots /> Message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 pl-10 p-3 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="Écrivez votre message ici..."
              rows={6}
              required
            />
            <FaCommentDots className="absolute left-3 top-[42px] text-gray-400 dark:text-gray-300" />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="contact-submit mt-4 p-3 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Envoi..." : "Envoyer"}
          </button>
        </form>

        <div className="mt-6 text-center text-gray-500 dark:text-gray-400">
          <p>Ou contactez-nous directement par email : <a href="mailto:christopherpaulemon103@gmail.com" className="underline hover:text-blue-500">christopherpaulemon103@gmail.com</a></p>
          <p className="mt-2">Adresse: Rue Louverture et Rebecca, Port-au-Prince, Haïti</p>
        </div>
      </div>

      {/* Scroll to Top */}
      {showScroll && (
        <button
          id="scrollTopBtn"
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition"
        >
          <FaArrowUp />
        </button>
      )}

      <Toaster position="top-right" />
    </div>
  );
};

export default Contact;
