import React from 'react'
import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { Additem } from '../redux/cartSlice';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
const Card = ({name,image,id,price,type}) => {

      let dispatch=useDispatch()

  return (
   
       <div className='w-[300px] h-[400px] bg-white p2 rounded-lg flex flex-col gap-3
        shadow-lg hover:border-2 border-green-300'>
       <div className='w-[100%] h-[60%] overflow-hidden rounded-lg ' >
      <img src={image} alt="" className='object-cover'/>
        </div>
        <div className='text-2xl font-semibold'>
        {name}
        </div>
        <div className='flex justify-between text-green-500'>
 <div className='text-lg font-bold text-green-500 '>{price}</div>  
 <div className='flex items-center justify-center gap-2
      text-lg font-semibold'>{type === "veg" ?<LuLeafyGreen />:<GiChickenOven />}<span>{type}</span></div>
        </div>
      <button className='w-full p-b rounded-lg bg-green-400
      text-white hover:bg-green-300 hover:text-green-950 transition-all
        font-semibold' onClick={()=>{dispatch(Additem({id:id,name:name,price:price,
        image:image,qty:1
        }));
        toast.success("Item Added")}
      }>Add to dish</button>
      </div>
    
  )     
}

export default Card
