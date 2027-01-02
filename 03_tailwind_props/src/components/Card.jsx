import React from "react";
// we wanna reuse this card again so we will not write the jsx again and again we will just create a component and change it's prop most omonnly used in ecommerce site where the everything is same but product details and image changes.
//components are nothing but prewrittent code that is reusable.

function Card(props){// the given prop here is an inbuilt property provided to us by react and we can make changes through it by passing the adequate variables in the App.jsx file.
    return(
        <>
        <div className="max-w-xs rounded-md shadow-md bg-black text-gray-100">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzJZ3AtB-lFm_44M8KGr2_rdXZ8RIZGlxB0yUUBEHoSg&s=10"
        alt=""
        className="object-cover object-center w-full rounded-t-md h-72 bg-gray-500"
      />
      <div className="mb-4 flex flex-col justify-between p-6 space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-wide">{props.username}</h2>
          <p className="text-gray-400">
           {props.text}  ipsum dolor sit amet consectetur, adipisicing elit. Distinctio
            tempora ipsum soluta amet corporis accusantium aliquid consectetur
            eaque!
          </p>
        </div>
        <button
          type="button"
          className="flex items-center justify-center w-full p-3 font-semibold tracking-wide rounded-md bg-gray-800 text-gray-200"
        >
          {props.username}
        </button>
      </div>
    </div>
        </>
    )
} 

export default Card