/**
 * Navigation shared by the Lounge Card editor and Item Counter.
 * The portal URL can be overridden by the public environment.
 */
const projectsBase = (process.env.NEXT_PUBLIC_KEI_PROJECTS_URL?.trim() ||
  "https://kei-projects.kei-projects.workers.dev").replace(/\/+$/, "");

export default function KeiProjectsNav() {
  return (
    <nav className="project-nav" aria-label="Kei Projects">
      <details>
        <summary>Kei Projects</summary>
        <div className="project-nav-menu">
          <a href={projectsBase + "/"}>Kei Projects ホーム</a>
          <a href="/lounge">Kei Lounge Card</a>
          <a href={projectsBase + "/music"}>Kei BRSTM Hub</a>
          <a href={projectsBase + "/table"}>Table Overlay</a>
          <a href={projectsBase + "/anime/"}>アニメ評価</a>
        </div>
      </details>
    </nav>
  );
}
