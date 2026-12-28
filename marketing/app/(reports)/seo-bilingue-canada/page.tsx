import { CanadaStudy, studyMetadata } from "@/components/CanadaStudy";

export const metadata = studyMetadata(true);

export default function Page() {
  return <CanadaStudy fr={true} />;
}
