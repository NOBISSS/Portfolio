export default function ProjectCover({ project }) {
  const index = (project.order || 1) - 1
  const colors = ['#ebdf59', '#86e4ca', '#f59ac1', '#a6a5ff', '#ffab75', '#88c8ff']
  return <div className={'project-cover cover-pattern-' + (index % 3)} style={{ '--cover-color': colors[index % colors.length] }} aria-hidden="true">
    <span className="cover-index">{String(index + 1).padStart(2, '0')} / PROJECT</span>
    <div className="cover-shape"><i /><i /><i /></div>
    <strong>{project.title}</strong>
  </div>
}
