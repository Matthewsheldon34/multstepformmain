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

  // 🔒 THE RULEBOOK — one function decides every step's requirements
  const canLeaveStep = (n) => {
    switch (n) {
      case 1:
        return Boolean(
          user.name.trim() && user.email.trim() && user.phone.trim()
        );
      case 2:
        return Boolean(selectedPlan);
      case 3:
        // add-ons are OPTIONAL per spec → always allowed
        return true;
      case 4:
        return true;   // summary has nothing to validate
      default:
        return false;
    }
  };

  // 🔒 central advance — every Next/Confirm button goes through this
  const tryAdvance = (fromStep) => {
    if (!canLeaveStep(fromStep)) {
      setError(
        fromStep === 1
          ? "Please fill in all fields before continuing."
          : fromStep === 2
          ? "Please select a plan before continuing."
          : "Please complete this step before continuing."
      );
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
      <div className="lg:flex gird gap-6 bg-white rounded-2xl shadow-lg p-4 w-full max-w-4xl min-h-[600px]">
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
              onNext={() => tryAdvance(1)}  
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
              onNext={() => tryAdvance(4)}
            />
          )}

          {step === 5 && <EndPoint user={user} />}
        </main>
      </div>
    </div>
  );
}

export default App;