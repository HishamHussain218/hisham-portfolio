import { ProjectsCarousel3D } from '../components/ProjectsCarousel3D';

export function ProjectsPage() {
  return (
    <div className="relative z-10 min-h-screen pt-[82px] flex items-center justify-center overflow-hidden">
      <ProjectsCarousel3D headingAs="h1" fullHeight />
    </div>
  );
}
