import React from 'react'
import { assets } from '../assets/assets'

const Footer = (props) => {
    return (
        <div className='bg-gray-900 w-full pt-10 px-4 md:px-20 lg:px-32 overflow-hidden '>
            {/* 2 part me bnege */}
            <div className='flex flex-col container justify-between items-start md:flex-row '>
                <div className='w-full md:w-1/3 mb-8 md:mb-09'>
                    <img src={assets.logo_dark} alt="" />
                    <p className='text-white'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iste, eaque quod necessitatibus earum, sunt optio sit amet, impedit facilis excepturi libero obcaecati fugiat esse sequi ullam similique tempora iure consequatur?
                        Numquam dolor debitis, eum fuga ut labore ducimus nobis asperiores. Quaerat vitae dolor sit nisi cupiditate, optio iure perspiciatis quibusdam officia dignissimos nam ea aut unde alias, praesentium, at animi.</p>
                </div>
                <div>
                    <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
                    <ul className='flex flex-col gap-4 text-gray-400'>
                        <a href="#Header" className='hover:text-white'>Home</a>
                        <a href="#About" className='hover:text-white'>About</a>
                        <a href="#Contact " className='hover:text-white'>Contact Us</a>
                        <a href="#Header" className='hover:text-white'>Privacy Policy</a>
                    </ul>
                </div>
                <div className='w-full md:w-1/3'>
                     <h3 className='text-white text-lg font-bold mb-4'>Subscribe to our newsletter</h3>
                     <p className='text-gray-400 max-w-80 mb-4'>The latest news,articles, and resources ,sent to your inbox weekly</p>
                     <div className='flex gap-4'>
                        <input type='email' placeholder='Enter your Email' className='text-gray-400 border border-gray-700 w-full p-2 md:w-auto'/>
                         <button className='rounded bg-blue-500 py-2 px-4 text-white'>Subscribe</button>
                     </div>
                </div>
            </div>


            {/* 2ndpart */}
            <div>
                <div>
                    <p className='text-gray-500 border-gray-700 text-center text-2xl' > Copyright 2024 &#169; Naina Madaan , All Rights Reserved</p>
                </div>
            </div>
        </div>
    )
}

export default Footer
