
// import React, { useState, useEffect } from 'react'
// import { motion } from "framer-motion"
// import { assets, projectsData } from "../assets/assets";

// const Projects = (props) => {
//     const[currentIndex,setcurrentIndex]=useState(0)
//     // for small device we will display 1 card and for large 4 display
//     const[cardstoshow,setcardstoshow]=useState(1)
// // update cards to show based on screen size
// useEffect(() => {
//   const updateCards = () => {
//     if (window.innerWidth >= 1024) {
//       setcardstoshow(4); // desktop → 4 cards
//     } else {
//       setcardstoshow(1); // mobile → 1 card
//     }
//   };

//   updateCards(); // initial call
// //   resize is eent name
//   window.addEventListener("resize", updateCards);
// //   to remove eventlstener
//   return () => window.removeEventListener("resize", updateCards);
// }, []);


//     // const nextproject=()=>{
//     //     // setcurrindex me jo bhi number hoga usme 1 -1 add hokr nyye projects aate rhyege
//     //     setcurrentIndex((previndex)=>(previndex+1)%projectsData.length)
//     //     // agr saare projects hogye tb kya hoga %projectsData.length ese krke vo 1st pe aajega
//     // }
//     // const prevproject=()=>{
//     //     // setcurrindex me jo bhi number hoga usme 1 -1 add hokr nyye projects aate rhyege
//     //     setcurrentIndex((previndex)=>(previndex===0)?projectsData.length-1:previndex-1)
//     //     // agr saare projects hogye tb kya hoga %projectsData.length ese krke vo 1st pe aajega
//     // }
//     const nextproject = () => {
//   setcurrentIndex((prevIndex) => {
//     if (prevIndex >= projectsData.length - cardstoshow) {
//       return 0; // reset
//     }
//     return prevIndex + 1; // ek ek card slide karega
//   });
// };

// const prevproject = () => {
//   setcurrentIndex((prevIndex) => {
//     if (prevIndex === 0) {
//       return projectsData.length - cardstoshow;
//     }
//     return prevIndex - 1; // ek ek card back slide
//   });
// };


//     return (
//         < motion.div
        
//         initial={{opacity:0 ,x:-200}}
//             transition={{duration:1.5}}
//             whileInView={{opacity: 1,x:0}}
//             viewport={{once:true}}className='container mx-auto py-4  px-6 md:px-20 w-full overflow-hidden pt-20 lg:px-32 my-20' id='Projects'>
//             <h1 className='text-2xl sm:text-4xl font-bold text-center'>Projects <span className='underline underline-offset-4 decoration-1 under font-light'>  Completed</span></h1>
//             <p className='text-center text-gray-500 mb-8 max-w-80 mx-auto text-1xl'>Crafting Spaces ,Building Legacies-Explore Our Portfolio</p>

//             {/* projects displayed in slider so add 2 images  for move forward or back*/}
//             <div className='flex justify-end items-center mb-8'>
//                 <button onClick={prevproject}
//                  className='p-2 bg-gray-200 rounded mr-2' aria-label='Previous Project'>
//                     <img src={assets.left_arrow}/>
//                 </button>
//                  <button  onClick={nextproject}
//                  className='p-2 bg-gray-200 rounded mr-2' aria-label='Next Project'>
//                     <img src={assets.right_arrow}/>
//                 </button>
//             </div>
//             {/* projects slider container */}
//             <div className='overflow-hidden '>           
//                 {/* in assets.js we have all the info abut 6 projects */}
//                 <div className='flex gap-8 transition-transform duration-500 ease-in-out'
//                 // transition kaise hogi
//                 // translatex- mtlb left side me movemnt hogi agr curreindx 0 h toh calculation 0 hogi mtlb slide nhi hogi
//                 // agr currindx 1 h toh 4 card show hogr 1*100/4=25 so slider will move by 25 %
//                 style={{transform:`translateX(-${(currentIndex*100)/cardstoshow})%`}}
                
//                 >
// {/* adding that array and we will map it */}
// {projectsData.map((project,index)=>(
//     // flex-shrink-0 means in flex agr space km h toh data apni size shrink krlege or sm:1/4 means 4 images aayegi ek baar me
//     <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
//         <img src={project.image} alt={project.title} className='w-full h-auto mb-14' />
//         {/* data of images */}
//         <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
//             <div className='inline-block bg-white w-3/4  px-4 py-2 shadow-md'>
// <h2 className='text-xl font-semibold text-gray-800'>{project.title}</h2>
// <p className='text-gray-500 text-sm'>{project.price}<span className='px-1'>|</span>{project.location}</p>
//             </div>
//         </div>
//     </div>
// ))}
//                 </div>
//             </div>

//         </motion.div>
//     )
// }

// export default Projects










import React, { useState, useEffect } from 'react'
import { motion } from "framer-motion"
import { assets, projectsData } from "../assets/assets";

const Projects = (props) => {
  const [currentIndex, setcurrentIndex] = useState(0)
  const [cardstoshow, setcardstoshow] = useState(1)

  // update cards to show based on screen size
  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth >= 1024) {
        setcardstoshow(4) // desktop → 4 cards
      } else {
        setcardstoshow(1) // mobile → 1 card
      }
    }

    updateCards() // initial call
    window.addEventListener("resize", updateCards)
    return () => window.removeEventListener("resize", updateCards)
  }, [])

  // 👉 FIXED next/prev logic
  const nextproject = () => {
    setcurrentIndex((prevIndex) => {
      if (prevIndex < projectsData.length - cardstoshow) {
        return prevIndex + 1 // move forward
      }
      return 0 // reset to first
    })
  }

  const prevproject = () => {
    setcurrentIndex((prevIndex) => {
      if (prevIndex > 0) {
        return prevIndex - 1 // move backward
      }
      return projectsData.length - cardstoshow // jump to last valid set
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className='container mx-auto py-4 px-6 md:px-20 w-full overflow-hidden pt-20 lg:px-32 my-20'
      id='Projects'
    >
      <h1 className='text-2xl sm:text-4xl font-bold text-center'>
        Projects <span className='underline underline-offset-4 decoration-1 under font-light'> Completed</span>
      </h1>
      <p className='text-center text-gray-500 mb-8 max-w-80 mx-auto text-1xl'>
        Crafting Spaces ,Building Legacies-Explore Our Portfolio
      </p>

      {/* navigation buttons */}
      <div className='flex justify-end items-center mb-8'>
        <button
          onClick={prevproject}
          className='p-2 bg-gray-200 rounded mr-2'
          aria-label='Previous Project'
        >
          <img src={assets.left_arrow} alt="Previous" />
        </button>
        <button
          onClick={nextproject}
          className='p-2 bg-gray-200 rounded mr-2'
          aria-label='Next Project'
        >
          <img src={assets.right_arrow} alt="Next" />
        </button>
      </div>

      {/* projects slider container */}
      <div className='overflow-hidden'>
        <div
          className='flex gap-8 transition-transform duration-500 ease-in-out'
          style={{ transform: `translateX(-${(currentIndex * 100) / cardstoshow}%)` }}
        >
          {projectsData.map((project, index) => (
            <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
              <img src={project.image} alt={project.title} className='w-full h-auto mb-14' />
              {/* overlay data */}
              <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                  <h2 className='text-xl font-semibold text-gray-800'>{project.title}</h2>
                  <p className='text-gray-500 text-sm'>
                    {project.price}<span className='px-1'>|</span>{project.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </motion.div>
  )
}

export default Projects
