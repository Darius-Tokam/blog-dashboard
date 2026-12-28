import { CanadaStudy, studyMetadata } from "@/components/CanadaStudy";

export const metadata = studyMetadata(false);

export default function Page() {
  return <CanadaStudy fr={false} />;
}
