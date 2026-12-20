'use server'
import { Suspense } from "react";
import Header from "@/components/header/Header";
import AboutMeSection from "@/components/aboutme/AboutMeSection";
import ProjectSection from "@/components/projects/ProjectSection";
import Footer from "@/components/footer/Footer";
import ExperienceSection from "@/components/experience/ExperienceSection";
import TechStackSection from "@/components/techstack/TechStackSection";
import dynamic from "next/dynamic";
import techStack from "@/variables/techstack/techstack";
import { getMe } from "@/query/auth.query";
import { GetUserMutation } from "@/gql/graphql";
import PhotoSection from "@/components/photosection/PhotoSection";
import FlyModelLoadingSection from "@/components/loader/ButterflyLoader";
import FlyModelSection from "@/components/3D/FlyModelSection";
import {
  HeaderSkeleton,
  AboutMeSkeleton,
  ExperienceSkeleton,
  ProjectSkeleton,
  TechStackSkeleton,
  PhotoSkeleton,
  FooterSkeleton,
} from "@/components/loader/SectionSkeletons";


export type Props = {
  searchParams: Promise<{
    [techStack.searchParam]?: string;
    [techStack.searchParamCategory]?: string;
    [techStack.searchPage]?: string;
    [techStack.searchPageCategory]?: string;
  }>
}

export default async function Page({ searchParams }: Props) {
  const params = await searchParams;
  const user: GetUserMutation['getUser'] | false = await getMe();

  return (
    <>
      <Suspense fallback={<HeaderSkeleton />}>
        <Header user={user} />
      </Suspense>
      <main className="flex flex-col items-center justify-between bg-gradient-to-r from-bg100 via-bg33 to-bg0">
        <FlyModelSection />
        <Suspense fallback={<AboutMeSkeleton />}>
          <AboutMeSection />
        </Suspense>
        {/* <Suspense fallback={<ProjectSkeleton />}>
          <ProjectSection selectedTechId={params[techStack.searchParam]} selectedPage={params[techStack.searchPage]} />
        </Suspense>
        <Suspense fallback={<TechStackSkeleton />}>
          <TechStackSection selectedCategoryId={params[techStack.searchParamCategory]} selectedPageCategory={params[techStack.searchPageCategory]} />
        </Suspense> */}
        <Suspense fallback={<ExperienceSkeleton />}>
          <ExperienceSection />
        </Suspense>
        {/* <Suspense fallback={<PhotoSkeleton />}>
          <PhotoSection />
        </Suspense> */}
      </main>
      <Suspense fallback={<FooterSkeleton />}>
        <Footer />
      </Suspense>
    </>
  );
}
