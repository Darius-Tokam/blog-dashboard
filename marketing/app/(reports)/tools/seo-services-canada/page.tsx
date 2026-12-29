import { SeoServices, servicesMetadata } from "@/components/SeoServices";

export const metadata = servicesMetadata(false);

export default function Page() {
  return <SeoServices fr={false} />;
}
