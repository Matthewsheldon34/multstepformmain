import { useState } from "react";
import SignUpForm from "./HomePage/SignUpForm";
import SelectPlan from "./HomePage/SelectPlan";
import Addsons from "./HomePage/Addsons";
import Summary from "./HomePage/Summary";
import EndPoint from "./HomePage/EndPoint";
import Sidebar from "./HomePage/Sidebar";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);
  const [user, setUser] = useState({ name: "", email: "", phone: "" });
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [quantities, setQuantities] = useState({});
  const [error, setError] = useState("");

  // 🔒 central advance — accepts fresh data so step 1 isn't a stale-state race
  const tryAdvance = (fromStep, freshUser = null) => {
    const u = freshUser ?? user;   // use the new data if passed, else existing state

    let valid = true;
    let msg = "";

    switch (fromStep) {
      case 1:
        valid = Boolean(u.name.trim() && u.email.trim() && u.phone.trim());
        msg = "Please fill in all fields before continuing.";
        break;
      case 2:
        valid = Boolean(selectedPlan);
        msg = "Please select a plan before continuing.";
        break;
      case 3:
      case 4:
        valid = true;
        break;
      default:
        valid = false;
        msg = "Something went wrong.";
    }

    if (!valid) {
      setError(msg);
      return;
    }

    setError("");
    setStep(fromStep + 1);
  };

  const goBack = (toStep) => {
    setError("");
    setStep(toStep);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 p-6">
      <div className="flex gap-6 bg-white rounded-2xl shadow-lg p-4 w-full max-w-4xl min-h-[600px]">
        <Sidebar currentStep={step} />

        <main className="flex-1 flex flex-col p-6">
          {error && (
            <div className="mb-3 p-2 rounded bg-red-100 text-red-700 text-sm">
              {error}
            </div>
          )}

          {step === 1 && (
            <SignUpForm
              user={user}
              setUser={setUser}
              onNext={(data) => tryAdvance(1, data)}   // ✅ data is the parameter
            />
          )}

          {step === 2 && (
            <SelectPlan
              billingCycle={billingCycle}
              setBillingCycle={setBillingCycle}
              selectedPlan={selectedPlan}
              setSelectedPlan={setSelectedPlan}
              onBack={() => goBack(1)}
              onNext={() => tryAdvance(2)}
            />
          )}

          {step === 3 && (
            <Addsons
              billingCycle={billingCycle}
              quantities={quantities}
              setQuantities={setQuantities}
              onBack={() => goBack(2)}
              onNext={() => tryAdvance(3)}
            />
          )}

          {step === 4 && (
            <Summary
              billingCycle={billingCycle}
              selectedPlan={selectedPlan}
              quantities={quantities}
              onBack={() => goBack(3)}
              onConfirm={() => tryAdvance(4)}
            />
          )}

          {step === 5 && <EndPoint user={user} />}
        </main>
      </div>
    </div>
  );
}

export default App;