import { ProjectShowcase } from "@/components/projects/project-showcase";
import { pageMetadata } from "@/lib/page-metadata";
import { projectsWithCaseStudies } from "@/lib/project-case-studies";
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
        <h1 className="text-3xl md:text-4xl font-semibold wrap-anywhere leading-normal">
          Things I’ve built
        </h1>
        {projectsWithCaseStudies.length === 0 && (
          <p className="mt-2">No projects yet.</p>
        )}
      </div>
      <ProjectShowcase />
    </>
  );
}
