import TextReveal from "./TextReveal";

const ProjectPage = ({ project }) => {
  return (
    <>
        <main>
            <section className="h-screen w-full flex pt-18 pb-8 px-7">
                <div className="firstSegment h-full w-[15%]">
                    <TextReveal>
                        <h3 className="text-[1rem]">{project.number}</h3>
                    </TextReveal>
                </div>
            </section>
        </main>
    </>
  )
}

export default ProjectPage;
