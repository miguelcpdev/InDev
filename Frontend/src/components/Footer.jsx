import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <Link
          to="/"
          className="site-footer-brand"
          aria-label={t("footer.aria.home")}
        >

          <span className="site-footer-name">
            In<span className="site-footer-accent">Dev</span>
          </span>
        </Link>

        <div className="site-footer-content">
          <p className="site-footer-text">{t("footer.description")}</p>

          <p className="site-footer-credits">
            {t("footer.credits.prefix")}{" "}
            <span className="site-footer-author">Rubén Rodríguez Martínez</span>{" "}
            {t("footer.credits.and")}{" "}
            <span className="site-footer-author">Miguel Crespo Pazos</span>.
          </p>
        </div>

        <span className="site-footer-tag">{t("footer.tag")}</span>
      </div>
    </footer>
  );
}
