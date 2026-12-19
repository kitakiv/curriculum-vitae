

const techStack = {
    id: "techStack",
    heading: "Tech Stack & Skills",
    text: "A comprehensive overview of my technical skills, tools, and technologies I work with to build exceptional digital experiences.",
    name: "TechStack",
    arrowSvg: "/svg/ok.svg",
    companySvg: "/svg/company.svg",
    periodSvg: "/svg/period.svg",
    doneSvg: "/svg/done.svg",
    portfolio: "Technical Expertise",
    all: "All",
    searchParam: "techId",
    searchParamCategory: "categoryId",
    searchPage: "techPage",
    searchPageCategory: "categoryPage",
    limit: 1,
}

const buttons = ["All", "Frontend", "Backend", "DevOps", "Testing", "Design", "Database", "Other"];
const techStacks = [
    {
        techName: "All",
        category: "Frontend",
        logo: "/svg/github.svg"
    },
    {
        techName: "TypeScript",
        category: "Frontend",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1280px-React-icon.svg.png?20220125121207"
    },
    {
        techName: "React",
        category: "Frontend",
        logo: "/svg/github.svg"
    },
]
export {buttons, techStacks}
export default techStack;