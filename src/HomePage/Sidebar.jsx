import bgSidebar from "../assets/bg-sidebar-desktop.svg";
import bgSidebarMobile from "../assets/bg-sidebar-mobile.svg"
const STEPS = [
  { number: 1, label: "Your Info" },
  { number: 2, label: "Select Plan" },
  { number: 3, label: "Add-ons" },
  { number: 4, label: "Summary" },
];

function Sidebar({ currentStep }) {
return (
    <div
    className="relative rounded-xl w-auto mt-5  lg:w-64  p-6 shrink-0  overflow-hidden "
    >
       <img
  src={bgSidebar}
  alt=""
  className="absolute inset-0 w-full  object-cover hidden md:block"
/>
<img
  src={bgSidebarMobile}
  alt=""
  className="absolute inset-0 w-full h-full object-cover md:hidden"
/>

    <ul className=" lg:grid flex gap-6 whitespace-nowrap w-auto mx-auto justify-center">
        {STEPS.map((s) => {
        const isActive = currentStep === s.number;
        return (
            <li key={s.number} className="flex items-center gap-2">
            <span
                className={`w-7 z-10 h-7 rounded-full flex items-center justify-center font-bold text-sm border transition-colors ${
                isActive
                    ? "bg-[hsl(206,94%,87%)] text-blue-950 border-transparent"
                    : "text-white border-white bg-transparent"
                }`}
            >
                {s.number}
            </span>

            <div className="flex flex-col z-10 ">
                <span className="text-xs uppercase hidden lg:block tracking-wide text-[hsl(231,11%,63%)]">
                Step {s.number}
                </span>
                <span className="text-sm font-bold text-white  hidden lg:block uppercase tracking-wide">
                {s.label}
                </span>
            </div>
            </li>
        );
        })}
    </ul>
    </div>
);
}

export default Sidebar;