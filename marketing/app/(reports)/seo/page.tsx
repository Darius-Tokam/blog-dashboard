import { SeoPrimer, primerMetadata } from "@/components/SeoPrimer";

export const metadata = primerMetadata(true);

export default function Page() {
  return <SeoPrimer fr={true} />;
}
