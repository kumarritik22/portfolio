import TextReveal from "./TextReveal";

const ProjectPage = ({ project }) => {
  return (
    <>
        <main>
            <section className="h-screen w-full flex pt-18 pb-8 px-7">
                <div className="firstSegment h-full w-[10%]">
                    <TextReveal>
                        <h3 className="text-[1rem]">{project.number}</h3>
                    </TextReveal>
                </div>
                <div className="secondSegment h-[88%] w-[28%] bg-red-700">
                    <div className="imageDiv h-full w-full">
                        <img className="h-full w-full object-cover" src={project.coverImage} />
                    </div>
                </div>
                <div className="thirdSegment h-[85%] w-[60%] pl-16 flex flex-col justify-end">
                    <div className="title">
                        <TextReveal splitBy="chars">
                            <h1 className="text-[2.5rem]">{project.title}</h1>
                        </TextReveal>
                    </div>
                </div>
            </section>
        </main>
    </>
  )
}

export default ProjectPage;
