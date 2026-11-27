
import {addson} from "../HomePage/plans"


function Addsons({ billingCycle,onBack,onNext,quantities, setQuantities }) {                  


  const getQty = (id) => quantities[id] ?? 0;

  const increment = (id) =>
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

  const decrement = (id) =>
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) - 1),
    }));

  const priceFor = (addon) => {                        
    const unit = billingCycle === "monthly" ? addon.monthly : addon.yearly;
    const qty = getQty(addon.id);
    return {
      unit,
      total: unit * qty,
      suffix: billingCycle === "monthly" ? "/mo" : "/yr",
    };
  };

  return (
    <div className="w-auto space-x-1.5 ">
        <form 
    className="  rounded-3xl  bg-[hsl(216, 56%, 98%)] px-2 py-5  grid justify-center gap-3.5 items-center h-auto w-auto">
      <div className="flex my-2 space-x-2 gap-2 mx-auto">
    
    <div className=" space-x-2  ">
 <div className="space-x-1.5 p-5  w-20 lg:w-auto">
        <h1 className="text-2xl whitespace-nowrap   font-bold font-sans p-2 text-[hsl(240,3%,6%)]">
          Pick add-ons
        </h1>
        <p className="text-[hsl(231,11%,63%)] font-mono text-xs whitespace-nowrap">
          Add-ons help enhance your gaming experience.
        </p>
      </div>
  <div className="space-y-3">
        {addson.map((addon) => {                        
          const qty = getQty(addon.id);
          const { unit, total, suffix } = priceFor(addon);

          return (
            <div
              key={addon.id}
              className={`flex items-center justify-between p-3 w-auto border-2 rounded-md ${
                qty > 0 ? "border-blue-950 bg-blue-300" : "border-gray-300"
              }`}
            >
              {/* checkbox + text */}
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={qty > 0}
                  onChange={() =>
                    qty > 0
                      ? setQuantities((p) => ({ ...p, [addon.id]: 0 }))
                      : increment(addon.id)
                  }
                  className="w-4 h-4 accent-blue-950"
                />
                <div>
                  <p className="font-medium text-[hsl(231,11%,63%)] whitespace-nowrap">{addon.label}</p>
                  <p className="text-sm text-[hsl(231,11%,63%)]  whitespace-nowrap">{addon.text}</p>
                </div>
              </label>

              {/* price + stepper */}
              <div className="flex items-center gap-3">
                <p className="text-sm font-medium text-[hsl(231,11%,63%)]">
                  ${unit}{suffix}
                  {qty > 1 && (
                    <span className="text-blue-950 font-bold">
                      {" "}× {qty} = ${total}{suffix}
                    </span>
                  )}
                </p>

                <div className="flex items-center gap-2 text-center">
                  <button
                    type="button"
                    onClick={() => decrement(addon.id)}
                    disabled={qty === 0}
                    className="w-7 h-7 rounded-full border cursor-pointer  border-blue-950 text-white font-bold disabled:opacity-30"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-bold text-white">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => increment(addon.id)}
                    className="w-7 h-7 rounded-full bg-blue-700 text-center  cursor-pointer text-white font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
    <div className="w-auto flex gap-5 justify-between mt-4">
<button
type="button"
onClick={onBack}
className="cursor-pointer w-24 h-10 text-xl font-bold font-serif  whitespace-nowrap text-blue-950"
>Go Back</button>
<button
type="button"
onClick={onNext}
className="cursor-pointer w-27 h-10 text-xl font-bold  whitespace-nowrap   font-serif bg-[hsl(213,96%,18%)] text-white rounded"
>Next Step</button>
</div>
    </div>
      </div>
    </form>
    </div>
  );
}

export default Addsons;