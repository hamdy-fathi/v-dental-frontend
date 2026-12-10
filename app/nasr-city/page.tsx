import type { Metadata } from "next";
import BranchPage, { branchMetadata, type BranchPageProps } from "@/components/site/BranchPage";

export const revalidate = 300;

export function generateMetadata(props: BranchPageProps): Promise<Metadata> {
  return branchMetadata("nasr-city", props);
}

export default function Page(props: BranchPageProps) {
  return <BranchPage id="nasr-city" {...props} />;
}
