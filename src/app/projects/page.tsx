import { ProjectShowcase } from "@/components/projects/project-showcase";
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
      <div>
        <h1 className="text-2xl font-semibold wrap-anywhere">
          Things I’ve built
        </h1>
        {projects.length === 0 && <p className="mt-2">No projects yet.</p>}
      </div>
      <ProjectShowcase />
    </>
  );
}
