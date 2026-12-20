export function SectionSkeleton({ height = 'h-96' }: { height?: string }) {
    return (
        <div className={`w-full ${height} animate-pulse bg-gradient-to-r from-bg100 via-bg33 to-bg0`} />
    );
}

export function HeaderSkeleton() {
    return (
        <div className="w-full h-screen animate-pulse bg-gradient-to-r from-bg100 via-bg33 to-bg0" />
    );
}

export function AboutMeSkeleton() {
    return <SectionSkeleton height="h-screen" />;
}

export function ExperienceSkeleton() {
    return <SectionSkeleton height="h-[600px]" />;
}

export function ProjectSkeleton() {
    return <SectionSkeleton height="h-[600px]" />;
}

export function TechStackSkeleton() {
    return <SectionSkeleton height="h-96" />;
}

export function PhotoSkeleton() {
    return <SectionSkeleton height="h-screen" />;
}

export function FooterSkeleton() {
    return <SectionSkeleton height="h-64" />;
}
