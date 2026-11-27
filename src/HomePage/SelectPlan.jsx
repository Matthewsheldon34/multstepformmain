import { plans } from "./plans";
import TogglePrice from "./TogglePrice";

function SelectPlan({
  billingCycle,
  setBillingCycle,
  selectedPlan,
  setSelectedPlan,
  onBack,
  onNext,
}) {
  return (
    <div className="p-5 mt-2">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[hsl(240,3%,6%)]">Select your plan</h1>
        <p className="text-sm text-[hsl(231,11%,63%)]">
          You have the option of monthly or yearly billing.
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-6">
        {plans.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          const price = billingCycle === "monthly" ? plan.monthly : plan.yearly;
          const suffix = billingCycle === "monthly" ? "/mo" : "/yr";

          return (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedPlan(plan.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              className={`relative flex flex-col gap-4 p-4 w-25 lg:w-40 border-2 rounded-md cursor-pointer transition-all ${
                isSelected
                  ? "border-blue-950 bg-blue-50 shadow-md"
                  : "border-gray-300 hover:border-blue-400"
              }`}
            >
              {isSelected && (
                <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-blue-950 text-white text-xs flex items-center justify-center">
                  ✓
                </span>
              )}
              <img src={plan.icon} alt="" className="w-10 h-10" />
              <div>
                <p className="font-medium text-blue-950">{plan.label}</p>
                <p className="text-sm text-gray-500 font-medium">
                  ${price}{suffix}
                </p>
                {billingCycle === "yearly" && (
                  <p className="text-xs text-blue-950 font-medium">2 months free</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-6">
        <TogglePrice
          billingCycle={billingCycle}
          setBillingCycle={setBillingCycle}
        />
      </div>

      <div className="flex justify-between mt-4">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer px-6 h-10 text-base font-bold text-[hsl(213,96%,18%)]"
        >
          Go Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="cursor-pointer px-6 h-10 text-base font-bold bg-[hsl(213,96%,18%)] text-white rounded whitespace-nowrap"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}

export default SelectPlan;