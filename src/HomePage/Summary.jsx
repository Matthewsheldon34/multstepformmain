
import {plans, addson} from "../HomePage/plans.js";


function Summary({billingCycle,SelectedPlan,quantities={},onBack,onNext}) {
 // ---------- plan ----------
 const plan=plans.find((p)=>p.id===SelectedPlan)?? plans[0];
 const planPrice=billingCycle==="monthly" ? plan.monthly:plan.yearly;
 const suffix =billingCycle ==="monthly"?"/mo":"/yr";

  // ---------- add-ons ----------
const selectedAddons=addson
.filter((a)=>(quantities[a.id]??0)>0)
.map((a)=>{
    const qty=quantities[a.id]
    const unit=billingCycle ==="monthly" ? a.monthly:a.yearly;
    return{
        ...a,
        qty,
        unit,
        lineTotal:unit *qty
    };
});

const addonsTotal=selectedAddons.reduce((sum,a)=>sum+a.lineTotal,0)

// ---------- grand total ----------
const total=planPrice + addonsTotal
return (
    <>
    <div className="w-auto space-x-1.5 p-5 ">
  <form 
    className="  rounded-3xl  bg-[hsl(220, 23%, 98%)] px-5 py-5  grid justify-center gap-3.5 items-center h-auto w-auto">
    <div className="flex my-2 space-x-2 gap-2 mx-auto">

        

    <div className=" space-x-2  ">
    <div className=" space-x-1.5 p-5 w-auto">
<label htmlFor="add-ons" className="text-2xl font-bold font-sans p-2 text-[hsl(240,3%,6%)]">
        Finishing up
    </label>
    <p className="text-[hsl(231,11%,63%)] font-mono font-bold text-sm whitespace-nowrap">Double-check everything looks OK before confirming.</p>

</div>


<div className="p-2 bg-[hsla(231, 48%, 8%, 0.53)] justify-between gap-3.5 items-center  w-auto border-2 border-gray-400 rounded">
{/* plan row */}
<div className="p-2 flex justify-between items-center">
    <div>
        <p className="text-xl font-bold text-[hsl(240,3%,6%)]">
            {plan.label}({billingCycle})
        </p>
        <button
        type="button"
        onClick={onBack}
        className="text-sm font-bold underline text-[hsl(231,11%,63%)] cursor-pointer"
        >
Change
        </button>
    </div>
    <p>
        ${planPrice}{suffix}
    </p>
</div>
<div className="border border-gray-500 my-1"></div>
{/* add-on rows */}
{selectedAddons.length===0?(
    <p className="p-2 text-sm text-[hsl(231,11%,63%)]">No adds-on selected.</p>
):(
    selectedAddons.map((a)=>(
        <div key={a.id} className="p-2 flex justify-between items-center"> 
        <h2 className="text-base font-normal ">
            {a.label}
            {a.qty> 1 &&(
<span className="text-sm text-gray-600 ">x{a.qty}</span>
            )}
        </h2>
        <p className="text-base font-bold ">${a.lineTotal}{suffix}</p>
        </div>
    ))
)}
</div>

  {/* ---------- total ---------- */}
<div className="p-2 flex justify-between items-center w-auto border-2 border-gray-700 rounded">
<h2 className="text-base font-normal text-[hsl(231,11%,63%)]">Total (per{billingCycle==="monthly"? "month":"year"})</h2>
<p className="text-xl font-bold text-[hsl(231,11%,63%)]">${total}{suffix}</p>
</div>

{/* ---------- nav ---------- */}
<div className="w-auto flex gap-5 justify-between mt-4">
<button 
type="button"
onClick={onBack}
className="cursor-pointer w-24 h-10 text-xl font-bold font-serif  text-blue-950 whitespace-nowrap"
>Go Back</button>
<button
type="button"
onClick={onNext}
className="cursor-pointer w-25 h-10 text-xl font-bold font-serif bg-[hsl(213,96%,18%)] text-white rounded"
>Confirm</button>
</div>

</div>
</div>
</form>
</div>
</>

);
}
export default Summary;






