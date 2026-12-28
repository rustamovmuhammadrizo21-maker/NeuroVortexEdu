import { courseData } from "@/lib/serverContent";
import { CourseView } from "./CourseView";

// HTML serverda tayyorlanadi va 10 daqiqada bir yangilanadi
export const revalidate = 600;
export const generateStaticParams = () => [];

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CourseView key={id} id={id} initial={await courseData(id)} />;
}
