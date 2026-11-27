import { useState} from "react";


function SignUpForm({user,setUser,onNext}) {
const [name,setName]=useState(user.name);
const [email,setEmail]=useState(user.email);
const [phone,setPhone]=useState(user.phone);
const [errors,setErrors]=useState({});

const handleSubmit=(e)=>{
    e.preventDefault();

    const newErrors={};
    if(!name.trim()){
        newErrors.name="This field is required";
    }
    if(!email.trim()){
        newErrors.email="This field is required";
    }
    if(!phone.trim()){
        newErrors.phone="This field is required";
    }

setErrors(newErrors);

if(Object.keys(newErrors).length===0 && typeof onNext==="function"){
      setUser({ name: name.trim(), email: email.trim(), phone: phone.trim() });  
      onNext();  
} onNext({ name: name.trim(), email: email.trim(), phone: phone.trim() }); 
};
return (
    <>

    <div className="space-x-2 justify-center ">
      
       
    <form onSubmit={handleSubmit}
    noValidate
    className="  rounded-2xl  px- py-2  flex justify-center gap-3.5 items-center  w-auto">
    
    <div className="space-x-0.5 px-2 py-2 w-auto flex">

{/* Form Fields */}
<div className="space-x-0.5 p-2 py-2 w-auto justify-center">
        <div className="p-5 w-auto space-x-1.5">
             <h2 className="text-3xl font-bold font-sans text-center text-[hsl(235,7%,64%)]">Sign Up</h2>
<h1 className="text-2xl font-bold font-sans p-2 text-[hsl(240,3%,6%)]"> Personal info</h1>
        <p className="text-[hsl(231,11%,63%)] font-mono text-sm">
Please provide your name, email address, and phone number.</p>
        </div>
    <div className="w-auto space-x-1.5 p-5">
<label htmlFor="name" className="text-xl font-sans text-[hsl(231,11%,63%)]  ">
        Name
        </label>
    {errors.name &&(
        <span className="text-xs font-bold text-red-500">{errors.name}</span>
    )}
    </div>
    <input 
    type="text" id="name"
    value={name}
    onChange={(e)=>setName(e.target.value)}
    placeholder="e.g. Stephen King" 
    className="text-[hsl(231,11%,63%)] text-sm font-sans p-1 w-full rounded border  border-gray-600"/>
        <div className="w-auto space-x-1.5 p-5">
<label htmlFor="email" className="text-xl font-sans  text-[hsl(231,11%,63%)]" >
        Email Address
        </label>
{errors.email &&(
    <span className="text-xs font-bold text-red-500">{errors.email}</span>
)}

        </div>
        <input type="email"
        id="email" 
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        placeholder="e.g. stephenking@lorem.com"  
        className="text-[hsl(231,11%,63%)]   text-sm font-sans p-1 w-full rounded border  border-gray-600"/>
        <div className="w-auto space-x-1.5 p-5">
<label htmlFor="phone" className="text-xl font-sans text-[hsl(231,11%,63%)]  ">
        Phone Number
        </label>
        {errors.phone &&(
<span className="text-xs font-bold text-red-500 ">{errors.phone}</span>
        )}
        </div>
        <input type="tel"
        id="phone" 
        value={phone}
        onChange={(e)=>setPhone(e.target.value)}
        placeholder=" e.g. +1 234 567 890" 
        className="text-[hsl(231,11%,63%)] text-sm font-sans p-1 w-full rounded border  border-gray-600"/>
    <div className="w-auto space-x-0.5 justify-between flex">
    

<button type="submit" className="cursor-pointer w-25 h-10 text-xl mt-2 font-bold font-serif text-white  whitespace-nowrap rounded bg-[hsl(213,96%,18%)]" >Next Step</button>
    </div>
    </div>
    </div>
    </form>
    </div>
    </>
);
}

export default SignUpForm;