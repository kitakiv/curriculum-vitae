import TextGray from "@/components/text/TextGray"
import TextHeading from "@/components/text/TextHeading"
import projects from "@/variables/projects/projects"
import FadeInSection from "@/components/animation/FadeInSection"
import TextPortfolio from "../text/TextPortfolio"
import ProjectComponent from "./components/ProjectsComponent"
import { getTechStacksCached } from "@/query/techStack.query"
import { getProjects } from "@/query/project.query"
import { GetTechStacksQuery } from "@/gql/graphql"
import TechButtons from "./components/TechButtons"
import { GetProjectsPaginationQuery } from "@/gql/graphql";
import techStack from "@/variables/techstack/techstack";

export default async function ProjectSection({ selectedTechId, selectedPage = 1 }: { selectedTechId?: string; selectedPage?: number })  {
    const techStacks: GetTechStacksQuery["techstacks"] = await getTechStacksCached();
    const projectsPagination: GetProjectsPaginationQuery["projectsPagination"] = await getProjects({ limit: techStack.limit, page: parseInt(selectedPage?.toString() || "1"), techId: (selectedTechId !== techStack.all ? selectedTechId : null) || null }); 
    return (
        <section className="flex flex-col relative z-10 items-center justify-center padding gap-4" id={projects.id}>
            <FadeInSection>
               <TextPortfolio tailwind="text-center">{projects.portfolio}</TextPortfolio>
                <TextHeading>{projects.heading}</TextHeading>
            </FadeInSection>
            <FadeInSection>
                <TextGray tailwind="text-center">{projects.text}</TextGray>
            </FadeInSection>
            <TechButtons techs={techStacks}/>
            <ProjectComponent columns={2} data={projectsPagination} />
        </section>
    )
}