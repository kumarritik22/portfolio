import ProjectPage from "@/components/ProjectPage.jsx";
import { projects } from "@/data/projects.js";

export default async function Page({ params }) {

    const { slug } = await params;

    const index = projects.findIndex((p) => p.slug === slug);
    const project = projects[index];

    return (
        <>
            <ProjectPage project={project} />
        </>
    );
}