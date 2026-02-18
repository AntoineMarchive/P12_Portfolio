import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import './Profile.scss'

export default function Profile() {
  const [ref, isVisible] = useIntersectionObserver()

  return (
    <section className="profile" id="profil">
      <div className="container">
        <h2 className="profile__title">Présentation</h2>
        <div
          ref={ref}
          className={`profile__content ${isVisible ? 'visible' : ''}`}
        >
          <div className="profile__text">
            <p>
              Fort d'une expérience de plus de <strong>20 ans dans la viticulture</strong>,
              notamment en tant que Responsable de propriétés viticoles à Saint-Émilion,
              j'ai développé des qualités de rigueur, de gestion d'équipe et de sens du
              détail. Animé depuis toujours par une curiosité pour les technologies
              numériques, j'ai entrepris une <strong>reconversion professionnelle</strong> vers
              les métiers du développement.
            </p>
            <p>
              Aujourd'hui, je suis <strong>développeur web</strong> et{' '}
              <strong>développeur d'applications Salesforce</strong>. Ma formation
              intensive via OpenClassrooms m'a permis d'acquérir des compétences solides
              en intégration front-end (HTML5, CSS3, JavaScript, React) ainsi qu'en
              développement back-end avec Apex et l'environnement Salesforce.
            </p>
            <p>
              Ce qui me motive au quotidien : concevoir des interfaces ergonomiques,
              automatiser les processus métiers, et proposer des solutions techniques
              fiables et sur mesure. Curieux, autonome et engagé, je continue à me
              perfectionner dans ces deux domaines complémentaires.
            </p>
          </div>
          <div className="profile__highlights">
            <div className="profile__highlight">
              <span className="profile__highlight-number">20+</span>
              <span className="profile__highlight-label">ans d'expérience professionnelle</span>
            </div>
            <div className="profile__highlight">
              <span className="profile__highlight-number">4</span>
              <span className="profile__highlight-label">projets réalisés</span>
            </div>
            <div className="profile__highlight">
              <span className="profile__highlight-number">11</span>
              <span className="profile__highlight-label">technologies maîtrisées</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
