import { ProjectShowcase } from "@/components/project-showcase";
import { pageMetadata } from "@/lib/page-metadata";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/projects",
  title: "Projects",
  description: `Selected projects and case studies by ${site.ownerName}.`,
});

export default function ProjectsPage() {
  return (
    <>
      <div className="page-intro">
        <h1>Projects</h1>
        {projects.length === 0 && <p>No projects yet.</p>}
      </div>
      <ProjectShowcase />
    </>
  );
}
