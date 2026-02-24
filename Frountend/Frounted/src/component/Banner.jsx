import React from 'react'


const Banner = () => {
  
  return (
    <div className="flex flex-row items-center justify-between px-16 py-10 w-full bg-black text-white mt-6">

      {/* Text Section */}
      <div className="w-[45%]">
        <h1 className="text-5xl font-bold hover:scale-130 transition duration-300 origin-left">
  Hello welcome here to learn something new everyday!!!!
</h1>

        <p className="py-6 text-xl font-medium hover:scale-130 transition duration-300 origin-left">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus quasi sunt accusamus est, quia et nihil quod! Veniam, reprehenderit distinctio cum consectetur beatae doloribus ratione soluta necessitatibus!
        </p>

        
      </div>

      {/* Image Section (LAST) */}
      <div className="w-[45%] flex justify-end">
        <img
          src="https://i.pinimg.com/originals/d9/fd/3b/d9fd3ba9894831fad8f46a49e5ed71d2.png"
          alt="Book"
          className="w-[70%] h-auto rounded-lg shadow-lg mt-8  hover:scale-130 transition duration-600 origin-right origin-top"
        />
      </div>

    </div>
  )
}

export default Banner

