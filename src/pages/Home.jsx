import React, { useContext } from 'react'
import Navbar from '../components/Navbar'
import Categories from '../components/Category'
import Card from '../components/Card'
import { food_items } from '../Food'
import { useState } from 'react'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

const Home = (item) => {

  let { cate, setCate, input, showCart, setShowCart } = useContext(dataContext)

  function filter(Category) {
    if (Category === "All") {
      setCate(food_items)
    }
    else {
      let newlist = food_items.filter((item) => (item.food_category === Category))
      setCate(newlist)
    }
  }

  let items = useSelector(state => state.cart)

  let subtotal = items.reduce((total, item) => total + item.qty*item.price, 0)
  let deliveryFee = 20;
  let taxes = subtotal * 0.5 / 100;
  let total = Math.floor(subtotal + deliveryFee + taxes)

  return (
    <div className='bg-slate-200 w-full min-h-[100vh]'>
      <Navbar />
      {!input ? <div className='flex flex-wrap justify-center items-center
         text-[15px] font-semibold text-gray-600 gap-6 
           m-1'>
        {Categories.map((item) => {

          return (
            <div className='w-[20vh] h-[20vh] bg-white flex justify-start items-start
          gap-5 p1 rounded-md shadow-xl flex-col hover:bg-green-200
          cursor-pointer transition-all duration-200 ' onClick={() => filter(item.name)}>

              <div>{item.icon}</div>
              <div>{item.name}</div>

            </div>
          )

        })}
      </div> : null}
      
      <div className='w-full flex flex-wrap gap-5 justify-center items-center pt pb'>
        {cate.length>1?
         cate.map((item) => (
          <Card name={item.food_name} image={item.food_image}
            price={item.price} id={item.id} type={item.food_type} />
        )):<div className='text-center text-2xl text-green-500 font-semibold
        p-em'>No Dish Found</div>}
       
      </div>
      <div className={`w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white
         shadow-xl p-slide transition-all 
         duration-500  overflow-auto ${showCart ? "translate-x-0" : "translate-x-full"}`}>
        <header className='w-full flex justify-between items-center'>
          <span className='text-green-400 text-[18px] font-semibold'>Order Items</span>
          <RxCross2 className='w-[30px] h-[30px] text-green-400 text-[18] 
          cursor-pointer hover:text-gray-600 font-semibold' onClick={() => setShowCart(false)} />
        </header>
          
          {items.length>0? <>
        <div className="w-full mt-c flex flex-col gap-5">
          {items.map((item) => (
            <Card2 name={item.name} price={item.price} image={item.image}
              id={item.id} qty={item.qty} />
          ))}
        </div>

        <div className="w-full border-t-2 border-b-2 border-gray-400 m-tax
         flex flex-col gap-3 p-tax  ">
          <div className="w-full flex justify-between items-center">
            <span className="text-xl text-gray-600 font-semibold ">subtotal</span>
            <span className="text-green-400 font-semibold text-lg">Rs {subtotal}/-</span>
          </div>
          <div>
            <div className="w-full flex justify-between items-center">
              <span className="text-xl text-gray-600 font-semibold ">Delivery Fee</span>
              <span className="text-green-400 font-semibold text-lg">Rs {deliveryFee}/-</span>
            </div>
          </div>
          <div>
            <div className="w-full flex justify-between items-center">
              <span className="text-xl text-gray-600 font-semibold ">Taxes</span>
              <span className="text-green-400 font-semibold text-lg">Rs {taxes}/-</span>
            </div>
          </div>



        </div>
           <div>
            <div className="w-full flex justify-between items-center p-tax">
              <span className="text-2xl text-gray-600 font-semibold ">Total</span>
              <span className="text-2xl  text-green-400 font-semibold text-lg">Rs {total}/-</span>
            </div>
          </div>
          <button className='w-full p-b rounded-lg bg-green-400
      text-white hover:bg-green-300 hover:text-green-950 transition-all
        font-semibold shadow-xl' onClick={()=>(
          toast.success("Order Placed") 
        )}>Place Order</button>
        </>:
        <div className='text-center text-2xl text-green-500 font-semibold
        p-em'     >Empty Card</div>}
       
      </div>
    </div>
  )
}

export default Home
