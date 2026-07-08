import OnboardingCard from "../components/OnboardingCard";
import ChecklistCard from "../components/ChecklistCard";
import onboardingRecords, { checklistItems } from "../data/onboarding";

function OnboardingPage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {onboardingRecords.map((record) => (
          <OnboardingCard key={record.id} record={record} />
        ))}
      </div>

      <div className="max-w-lg">
        <ChecklistCard items={checklistItems} />
      </div>
    </div>
  );
}

export default OnboardingPage;
