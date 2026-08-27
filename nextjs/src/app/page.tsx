import Header from '@/components/Header/Header';
import ProjectList from '@/components/ProjectList/ProjectList';
import { projects } from '@/data/projects';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <ProjectList projects={projects} />
      </main>
    </>
  );
}
