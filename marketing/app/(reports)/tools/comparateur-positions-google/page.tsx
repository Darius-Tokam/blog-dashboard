import { rankMetadata, RankTracker } from "@/components/tools/RankTracker";

export const metadata = rankMetadata(true);

export default function Page() {
  return <RankTracker fr={true} />;
}
