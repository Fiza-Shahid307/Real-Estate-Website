import { useState,useEffect } from "react"
function Navbar(){
    const[mobilemenu,setmobilemenu]=useState(false);
    useEffect(()=>{
        if(mobilemenu){
             document.body.style.overflow="hidden";   
        }else{
            document.body.style.overflow="auto";
        }
        return()=>{
             document.body.style.overflow="auto";
        }
    },[mobilemenu])
    return(
        <div className="absolute top-0 left-0 w-full z-10 overflow-x-hidden">
            <div className="container mx-auto flex justify-between items-center py-4">
           <img src="logo.png" alt="" className="ml-12"/>
           <ul className="hidden md:flex gap-7  ">
            <a href="#Header" className="text-white  no-underline  cursor-pointer hover:text-gray-400">Home</a>
            <a href="#About" className="text-white no-underline cursor-pointer hover:text-gray-400">About</a>
            <a href="#Projects" className="text-white no-underline cursor-pointer hover:text-gray-400">Projects</a>
            <a href="#Testimonials" className="text-white no-underline cursor-pointer hover:text-gray-400">Testimonials</a>
           </ul>
           <button className="hidden md:block bg-white px-5 py-2 md:px-10 lg:px-10 rounded-full mr-20">Signup</button>
           <img onClick={()=>setmobilemenu(true)} src="hamburger.png" alt="" className="md:hidden cursor-pointer" />
           </div>

           {/* ---------------Mobile Menu-------------- */}

           <div className={`md:hidden ${mobilemenu? 'fixed w-full':'h-0 w-0'} fixed w-full right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
            <div className="flex justify-end p-6">
            <img src="cross_icon.svg "onClick={()=>setmobilemenu(false)} className="w-6 cursor-pointer" alt=""/>
            </div>
            <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
                <a onClick={()=>setmobilemenu(false)} href="#Header" className="px-4 py-2 rounded-full inline-block">Home</a>
                <a onClick={()=>setmobilemenu(false)} href="#About" className="px-4 py-2 rounded-full inline-block">About</a>
                <a onClick={()=>setmobilemenu(false)} href="#Projects" className="px-4 py-2 rounded-full inline-block">Projects</a>
                <a onClick={()=>setmobilemenu(false)} href="#Testimonials" className="px-4 py-2 rounded-full inline-block">Testimonials</a>
            </ul>
           </div>
        </div>
    )
}
export default Navbar