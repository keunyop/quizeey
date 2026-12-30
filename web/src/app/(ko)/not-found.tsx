import { MissingPage } from "@/components/MissingPage";
import { cookingRecoveryExams } from "@/lib/cooking-availability";

export default function NotFound() {
  return <MissingPage locale="ko" exams={cookingRecoveryExams} />;
}
