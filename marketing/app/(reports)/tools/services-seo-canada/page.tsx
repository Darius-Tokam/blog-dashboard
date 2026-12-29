import { SeoServices, servicesMetadata } from "@/components/SeoServices";

export const metadata = servicesMetadata(true);

export default function Page() {
  return <SeoServices fr={true} />;
}
