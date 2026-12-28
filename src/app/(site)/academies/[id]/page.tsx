import { academyData } from "@/lib/serverContent";
import { AcademyView } from "./AcademyView";

// HTML serverda tayyorlanadi va 10 daqiqada bir yangilanadi
export const revalidate = 600;
export const generateStaticParams = () => [];

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AcademyView key={id} id={id} initial={await academyData(id)} />;
}
