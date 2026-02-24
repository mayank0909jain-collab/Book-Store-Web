import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Link } from "react-router-dom";

const Freebox = () => {
  return (
    <div className="mx-20 my-10 text-white">

      <h1 className="text-4xl font-bold mb-4">🫨 Free Books Only For You!</h1>
      <p className="text-xl text-gray-300 mb-8">
        Explore free books and learn something new every day. Download and read without any cost.
      </p>

      {/* Slider */}
      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
      >

        {/* Book 1 */}
        <SwiperSlide>
          <div className="bg-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition">
            <img
              src="https://i.pinimg.com/736x/85/06/2f/85062f4ff0ffff2cba85c3eedd57ae72.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Story of the Book</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full text-sm font-semibold">
                  FREE
                </span>
              </div>

              <p className="text-gray-400 mt-2">
                A great storytelling book.
              </p>

              <div className="flex justify-between mt-4">
                <span className="line-through">$49</span>
                {/* <button className="bg-blue-600 px-4 py-2 rounded  hover:bg-amber-600 ">Read Now</button> */}
                <Link to='/book'><button className="bg-blue-600 px-4 py-2 rounded  hover:bg-amber-600 ">Read Now</button></Link>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Book 2 */}
        <SwiperSlide>
          <div className="bg-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition">
            <img
              src="https://i.pinimg.com/736x/7c/ea/be/7ceabe2336fa367d24f889b2301fda71.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">Learn Programming</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">FREE</span>
              </div>

              <p className="text-gray-400 mt-2">Start coding today.</p>

              <div className="flex justify-between mt-4">
                <span className="line-through">$99</span>
                 <Link to='/book'><button className="bg-blue-600 px-4 py-2 rounded  hover:bg-amber-600 ">Read Now</button></Link>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Book 3 */}
        <SwiperSlide>
          <div className="bg-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition">
            <img
              src="https://i.pinimg.com/736x/f5/6b/84/f56b846cfa24a0867089cd6e478d8a21.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">Self Growth</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">FREE</span>
              </div>

              <p className="text-gray-400 mt-2">Improve mindset & habits.</p>

              <div className="flex justify-between mt-4">
                <span className="line-through">$39</span>
                 <Link to='/book'><button className="bg-blue-600 px-4 py-2 rounded  hover:bg-amber-600 ">Read Now</button></Link>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition">
            <img
              src="https://i.pinimg.com/736x/5f/a4/db/5fa4dbe8bf75abc778066e0dd2ff8b16.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">Yoni</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">FREE</span>
              </div>

              <p className="text-gray-400 mt-2">It gives you power.</p>

              <div className="flex justify-between mt-4">
                <span className="line-through">$39</span>
                 <Link to='/book'><button className="bg-blue-600 px-4 py-2 rounded  hover:bg-amber-600 ">Read Now</button></Link>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition">
            <img
              src="https://i.pinimg.com/1200x/5d/18/5f/5d185f535c48438a96e69798a3c449f5.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">Civil War</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">FREE</span>
              </div>

              <p className="text-gray-400 mt-2">Ironman vs Caption America.</p>

              <div className="flex justify-between mt-4">
                <span className="line-through">$39</span>
                 <Link to='/book'><button className="bg-blue-600 px-4 py-2 rounded  hover:bg-amber-600 ">Read Now</button></Link>
              </div>
            </div>
          </div>
        </SwiperSlide>


        <SwiperSlide>
          <div className="bg-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition">
            <img
              src="https://i.pinimg.com/originals/e1/fb/1a/e1fb1a35b38bafd0ff032037c67e7161.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">Do More</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">FREE</span>
              </div>

              <p className="text-gray-400 mt-2">DO Everthing.</p>

              <div className="flex justify-between mt-4">
                <span className="line-through">$39</span>
                <Link to='/book'><button className="bg-blue-600 px-4 py-2 rounded  hover:bg-amber-600 ">Read Now</button></Link>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition">
            <img
              src="https://i.pinimg.com/736x/11/42/b8/1142b897f1d04b6689b53d801da8c8d5.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">You vs You</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">FREE</span>
              </div>

              <p className="text-gray-400 mt-2">Lets see how will win.</p>

              <div className="flex justify-between mt-4">
                <span className="line-through">$39</span>
                <Link to='/book'><button className="bg-blue-600 px-4 py-2 rounded  hover:bg-amber-600 ">Read Now</button></Link>
              </div>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default Freebox;
