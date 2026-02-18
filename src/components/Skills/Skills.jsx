import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import data from '../../data/data.json'
import SkillCard from './SkillCard'
import './Skills.scss'

export default function Skills() {
  const [titleRef, titleVisible] = useIntersectionObserver()
  const [gridRef, gridVisible] = useIntersectionObserver()

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2
          ref={titleRef}
          className={`skills__title ${titleVisible ? 'visible' : ''}`}
        >
          Compétences
        </h2>
        <div
          ref={gridRef}
          className={`skills__grid stagger-children ${gridVisible ? 'visible' : ''}`}
        >
          {data.skills.map((skill) => (
            <SkillCard key={skill.label} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  )
}
