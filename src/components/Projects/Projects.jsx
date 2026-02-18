import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import data from '../../data/data.json'
import ProjectCard from './ProjectCard'
import './Projects.scss'

export default function Projects() {
  const [titleRef, titleVisible] = useIntersectionObserver()
  const [gridRef, gridVisible] = useIntersectionObserver()

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2
          ref={titleRef}
          className={`projects__title ${titleVisible ? 'visible' : ''}`}
        >
          Projets
        </h2>
        <div
          ref={gridRef}
          className={`projects__grid stagger-children ${gridVisible ? 'visible' : ''}`}
        >
          {data.projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
