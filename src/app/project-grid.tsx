import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { type Locale, localizePath } from "@/lib/i18n";

type Props = {
  projects: Project[];
  locale: Locale;
};

export function ProjectGrid({ projects, locale }: Props) {
  return (
    <div className="projects-grid">
      {projects.map((project) => (
        <Link
          href={localizePath(`/projects/${project.slug}`, locale)}
          className="proj"
          key={project.slug}
        >
          <div className="ph">
            <Image
              src={`/images/projects/${project.slug}/${project.images[0]}`}
              alt={project.title[locale]}
              fill
              sizes="(max-width: 600px) 100vw, (max-width: 920px) 50vw, 33vw"
            />
          </div>
          <div className="info">
            <span className="tag">{project.category[locale]}</span>
            <h4>{project.title[locale]}</h4>
          </div>
        </Link>
      ))}
    </div>
  );
}
