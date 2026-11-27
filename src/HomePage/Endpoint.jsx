import IconThankYou from "../assets/icon-thank-you.svg";

function EndPoint(){
    return(
        <>
        <div className="space-x-2 p-5  mt-2 ">
            <form 
    className="  rounded-3xl  bg-[hsl(213,96%,18%)] px-5 py-5 mx-auto   grid justify-center gap-3.5 items-center h-auto w-auto">
    <div className="flex my-2 space-x-2 gap-2 mx-auto">


<div className=" space-x-2 w-auto  mx-auto justify-center ">
<div className="p-5 mx-auto justify-center items-center text-center">
<img src={IconThankYou} alt="" className="mx-auto p-2 mb-2"/>
<h2 className="text-2xl font-bold font-mono text-white ">Thank you!</h2>
</div>
<div className="w-auto  mx-auto justify-center p-1 text-center">
<p className="text-[hsl(231,11%,63%)] font-mono px-2 ">  Thanks for confirming your subscription! We hope you have fun 
using our platform. If you ever need support, please feel free 
to email us at support@loremgaming.com.</p>

</div>
    </div>


    </div>      
</form>
        </div>
        </>
    )
}

export default EndPoint