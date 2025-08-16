import React, { useEffect, useState } from 'react'
import {assets} from'../assets/assets'
const Navbar = (props) => {
     //  us menu icon ke click hone pe phone decvices k liye menu dikhe or croos icon pe click hkr vo htt jaye uske liye state variable bnayege
    const[showmobilemenu,setshowmobilemenu]=useState(false)  //initially false means hidden for medium and large devices
    // whenever mobile menu is open we have to prevent the screen from scrolling so use useeffect
    // whenever their will be change in showmobile menu then the arrow fn will be executed

    useEffect(()=>{
  if(showmobilemenu){
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }

  return () => {
    document.body.style.overflow = 'auto';
  };
}, [showmobilemenu]);   // ✅ boolean ko array ke andar rakho

    return (
 <div className='absolute top-0 left-0 w-full z-10'>
            <div className='container flex mx-auto   justify-between items-center py-4 px-6 md:px-20 lg-32 bg-transparent'>
                <img src={assets.logo}/>
                {/* small devices ke liye ye list hidden rhyegi jb md medium hojega tb vo flex me aajegi line me */}
                {/* ab menu items hidden h uske liye ek header component bna lo jisme navigation bar hoga */}
                <ul className='hidden md:flex gap-7 text-white '>
                    <a href="#Header" className='cursor-pointer hover:text-gray-400'>Home</a>
                 <a href="#About" className='cursor-pointer hover:text-gray-400'>About</a>
                 <a href="#Projects" className='cursor-pointer hover:text-gray-400'>Projects</a>
                 <a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
                </ul>
                <button className='hidden md:block bg-white px-8 py-2 rounded-full'>Sign up</button>
            {/* ab small devices pe toh ul list hmne hidden kr rkhi h isliye ek icon add krke uske and saare ul list ki items daalege */}
{/* visible for mobile screen */}
            <img  onClick={()=>setshowmobilemenu(true)}src={assets.menu_icon} alt="" className='md:hidden w-7 cursor-pointer'/>
            </div>
            {/* -----------mobile menu */}
            <div className={`md:hidden ${showmobilemenu? 'fixed w-full':'h-0 w-0'}  right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`} >
                <div className='flex justify-end p-6 cursor-pointer'>
                    {/* to close the mobile icons in smaller screens */}
                    <img  onClick={()=>setshowmobilemenu(false)}src={assets.cross_icon} className="w-6"alt="" />
                </div>
                <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                    <a   onClick={()=>setshowmobilemenu(false)}href="#Header" className='px-4 py-2 rounded-full inline-block'>Home</a>
                     <a  onClick={()=>setshowmobilemenu(false)} href="#About" className='px-4 py-2 rounded-full inline-block'>About</a>
                 <a   onClick={()=>setshowmobilemenu(false)}href="#Projects" className='px-4 py-2 rounded-full inline-block'>Projects</a>
                 <a  onClick={()=>setshowmobilemenu(false)} href="#Testimonials" className='px-4 py-2 rounded-full inline-block'>Testimonials</a>
                </ul>
            </div>
        </div>
    )
}

export default Navbar
