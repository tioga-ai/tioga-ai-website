import { askReport } from "@/lib/ask-report";

export async function POST(req: Request) {
  return askReport(req);
}
