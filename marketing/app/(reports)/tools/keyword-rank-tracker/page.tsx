import { rankMetadata, RankTracker } from "@/components/tools/RankTracker";

export const metadata = rankMetadata(false);

export default function Page() {
  return <RankTracker fr={false} />;
}
