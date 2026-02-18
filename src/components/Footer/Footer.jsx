import './Footer.scss'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          &copy; {year} Antoine Marchive — Développeur Web &amp; Salesforce
        </p>
        <div className="footer__links">
          <a
            href="mailto:antoine.marchive@orange.fr"
            className="footer__link"
          >
            ✉ Contactez-moi
          </a>
          <a
            href="https://linkedin.com/in/antoine-marchive"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link footer__link--primary"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
