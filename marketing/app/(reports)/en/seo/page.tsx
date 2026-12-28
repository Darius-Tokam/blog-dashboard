import { SeoPrimer, primerMetadata } from "@/components/SeoPrimer";

export const metadata = primerMetadata(false);

export default function Page() {
  return <SeoPrimer fr={false} />;
}
