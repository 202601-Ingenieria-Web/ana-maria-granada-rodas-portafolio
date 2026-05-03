import { Sidebar } from "@/components/organisms/Sidebar";
import { SocialMenu } from "@/components/organisms/SocialMenu";
import { ProfileSection } from "@/components/organisms/ProfileSection";
import { KnowledgeSection } from "@/components/organisms/KnowledgeSection";
import { EducationSection } from "@/components/organisms/EducationSection";
import { PortfolioSection } from "@/components/organisms/PortfolioSection";
import { Footer } from "@/components/organisms/Footer";

/**
 * Home — entrada principal del CV.
 * Estructura:
 *   - Sidebar fijo a la izquierda
 *   - Contenido central con scroll vertical
 *   - Menú de redes sociales fijo a la derecha
 */
export default function Home() {
  return (
    <div className="min-h-dvh bg-background p-3 md:p-4">
      <div className="lg:pl-76 xl:pl-84 lg:pr-20">
        <Sidebar />
        <SocialMenu />

        <main className="flex flex-col gap-4 max-w-5xl mx-auto">
          <ProfileSection />
          <KnowledgeSection />
          <EducationSection />
          <PortfolioSection />
          <Footer />
        </main>
      </div>
    </div>
  );
}
