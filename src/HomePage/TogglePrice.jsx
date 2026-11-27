
function  TogglePrice({billingCycle, setBillingCycle}){
    
const isYearly = billingCycle ==="yearly";

    return(
        <>
        <div className="flex justify-center gap-3.5 items-center mx-auto rounded w-7/12 bg-[hsla(192,3%,63%,0.58)]">
            <button
            type="button"
            onClick={() => setBillingCycle("monthly")}
            className={`text-lg font-sans text-[hsl(213,96%,18%)] cursor-pointer  ${!isYearly ? "font-bold":"" }`}>Monthly</button>
                <div className=" relative rounded-full shadow-md bg-blue-950 flex items-center h-6 w-10 cursor-pointer "

>
<button
role="switch"
type="button"
aria-checked={isYearly}
aria-label="toggle billing cycle"
onClick={()=>setBillingCycle(isYearly ? "monthly" :"yearly")}
>
<span className={`absolute top-1 left-1 h-4 w-4  cursor-pointer rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out ${isYearly ? "translate-x-4":"translate-x-0"}`} />

</button>

    </div>
    
            <button 
            type="button" 
            onClick={() => setBillingCycle("yearly")}
            className={`text-lg font-sans text-[hsl(213,96%,18%)] cursor-pointer ${isYearly ? "font-bold" : ""}`}>Yearly</button>
        </div>
        </> 
    )
}
export default TogglePrice;