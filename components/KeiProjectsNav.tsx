/**
 * Navigation shared by the Lounge Card editor and Item Counter.
 * The portal URL can be overridden by the public environment.
 */
const projectsUrl = process.env.NEXT_PUBLIC_KEI_PROJECTS_URL?.trim() || "https://kei-projects-33b53.web.app/";

export default function KeiProjectsNav() {
  return (
    <nav className="project-nav" aria-label="Kei Projects">
      <details>
        <summary>Kei Projects</summary>
        <div className="project-nav-menu">
          {projectsUrl && <a href={projectsUrl}>Kei Projects ホーム</a>}
          <a href="/">Kei Lounge Card</a>
          <a href="https://kei-brstm-hub.vercel.app/" target="_blank" rel="noopener noreferrer">
            Kei BRSTM Hub
          </a>
          <a href="https://pitwall-mkw-overlay.kei-projects.workers.dev/" target="_blank" rel="noopener noreferrer">Table Overlay</a>
        </div>
      </details>
    </nav>
  );
}
