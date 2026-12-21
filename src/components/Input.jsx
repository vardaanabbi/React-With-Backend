import React, { useId } from 'react'

// function needs to be wrapped inside fowardRef hook . 


const Input = React.forwardRef(function Input(
   { label , type = "text" , className = " " , ...props } , ref 
) {
    const id = useId(); 
  return (
    <div className='w-full'>
        {
        label && <label block mb-1 > {label} </label>
        }
        <input type="type" className={` ${className} px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full `} 
        ref={ref} {...props} id = {id} />
    </div>
  )
})

export default Input