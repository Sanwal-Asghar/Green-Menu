import React, { useContext } from 'react'
import { useEffect } from 'react';
import { MdFastfood } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { FiShoppingBag } from "react-icons/fi";
import { dataContext } from '../context/UserContext';
import { food_items } from '../Food';
import { useSelector } from 'react-redux';


const Navbar = () => {

      let {input,setInput,cate,setCate,showCart,setShowCart}= useContext(dataContext)
      useEffect(()=>{
            let newlist=food_items.filter((item)=>item.food_name.
            includes(input) || item.food_name.toLowerCase().includes(input))
            setCate(newlist)
      },[input])
        let items=useSelector(state=>state.cart)  
        console.log(items)
  return (
   <div className=' w-full h-[10vh] flex justify-around items-center'>
            <div className=' w-[60px] h-[60px] bg-white flex justify-center items-center
              rounded-md shadow-xl'>
              <MdFastfood className='w-[30px] h-[30px] text-green-500'/>
           </div>  
           <form className="flex items-center  gap-5 bg-white abc rounded-md shadow-md
            w-[45%] h-[60px] md:w-[70%]" 
            onSubmit={(e)=>{
                e.preventDefault()
            }}  
            >
            <IoIosSearch className='text-green-500 w-[20px] h-[20px]' />
            <input type="text" placeholder='Search items...'
            className='w-[100%] outline-none bg-transparent text-[16px] md:text-[20px]
                '
                 onChange={(e)=>{
                      setInput(e.target.value)}} value={input}
                     />
           </form>
           <div className='w-[60px] h-[60px] bg-white flex justify-center items-center relative
            rounded-md shadow-xl cursor-pointer' onClick={()=>{
              setShowCart(true) 
              }}>
              <span className='absolute top-0 right-2 text-green-500 font-bold'>{items.length}</span>
            <FiShoppingBag  className='w-[30px] h-[30px] text-green-500 '/>
           </div>

   </div>
  )
}

export default Navbar
