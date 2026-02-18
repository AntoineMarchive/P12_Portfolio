export default function SkillCard({ skill }) {
  return (
    <article className="skill-card">
      <div className="skill-card__icon">
        <img src={skill.logo} alt={skill.label} loading="lazy" />
      </div>
      <h3 className="skill-card__label">{skill.label}</h3>
    </article>
  )
}
