import { lessonPreviewData } from "@/lib/serverContent";
import { LessonView } from "./LessonView";

// HTML serverda tayyorlanadi va 10 daqiqada bir yangilanadi
export const revalidate = 600;
export const generateStaticParams = () => [];

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <LessonView key={id} id={id} initial={await lessonPreviewData(id)} />;
}
