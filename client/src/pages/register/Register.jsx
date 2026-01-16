import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Register.module.scss";
import api from "../../middleware/api";
import { isAuthenticated } from "../../utils/auth";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await api.post("/auth/register", formData);

      // Показываем сообщение об успехе
      setSuccess(true);

      // Через 2 секунды перенаправляем на страницу логина
      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Erreur lors de l'inscription. Veuillez réessayer."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.register}>
      <div className={styles.container}>
        <div className={styles.registerCard}>
          <div className={styles.registerHeader}>
            <h1 className={styles.title}>Inscription</h1>
            <p className={styles.subtitle}>
              Créez votre compte pour accéder au tableau de bord
            </p>
          </div>

          {success && (
            <div className={styles.successMessage} role="alert">
              Inscription réussie ! Redirection vers la page de connexion...
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            {error && (
              <div className={styles.errorMessage} role="alert">
                {error}
              </div>
            )}

            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="votre@email.com"
                disabled={isSubmitting || success}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>
                Mot de passe *
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                className={styles.input}
                placeholder="••••••••"
                disabled={isSubmitting || success}
              />
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting || success}
            >
              {isSubmitting ? "Inscription..." : "S'inscrire"}
            </button>

            <div className={styles.loginLink}>
              <p>
                Déjà un compte ?{" "}
                <Link to="/login" className={styles.link}>
                  Se connecter
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
