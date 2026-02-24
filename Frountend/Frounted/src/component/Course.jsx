import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const Course = () => {
  return (
    <div className=" bg-black text-white p-10 rounded-xl">

      {/* Heading */}
      <h1 className="text-5xl font-bold mb-4 text-center hover:scale-110 transition duration-300 origin-top">
        Welcome to our Course Section!!
      </h1>

      <p className="text-xl text-white mb-8 text-center">
        Explore books and learn something new every day. You can buy any book very easily.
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
          <div className="rounded-xl shadow-lg p-4 hover:scale-105 transition bg-gray-900">
            <img
              src="https://i.pinimg.com/736x/85/06/2f/85062f4ff0ffff2cba85c3eedd57ae72.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Story of the Book</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full text-sm font-semibold">
                  $39
                </span>
              </div>

              <p className="text-gray-400 mt-2">A great storytelling book.</p>

              <div className="flex justify-between mt-4">
                <p>10% off <span className="line-through">$49</span></p>
                <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Book 2 */}
        <SwiperSlide>
          <div className="rounded-xl shadow-lg p-4 hover:scale-105 transition bg-gray-900">
            <img
              src="https://i.pinimg.com/736x/7c/ea/be/7ceabe2336fa367d24f889b2301fda71.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">Learn Programming</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">$49</span>
              </div>

              <p className="text-gray-400 mt-2">Start coding today.</p>

              <div className="flex justify-between mt-4">
                <p>10% off <span className="line-through">$99</span></p>
                <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Book 3 */}
        <SwiperSlide>
          <div className="rounded-xl shadow-lg p-4 hover:scale-105 transition bg-gray-900">
            <img
              src="https://i.pinimg.com/736x/f5/6b/84/f56b846cfa24a0867089cd6e478d8a21.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">Self Growth</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">$4</span>
              </div>

              <p className="text-gray-400 mt-2">Improve mindset & habits.</p>

              <div className="flex justify-between mt-4">
                <p>10% off <span className="line-through">$39</span></p>
                <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Book 4 */}
        <SwiperSlide>
          <div className="rounded-xl shadow-lg p-4 hover:scale-105 transition bg-gray-900">
            <img
              src="https://i.pinimg.com/736x/5f/a4/db/5fa4dbe8bf75abc778066e0dd2ff8b16.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">Yoni</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">$5</span>
              </div>

              <p className="text-gray-400 mt-2">It gives you power.</p>

              <div className="flex justify-between mt-4">
                <p>10% off <span className="line-through">$39</span></p>
                <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Book 5 */}
        <SwiperSlide>
          <div className="rounded-xl shadow-lg p-4 hover:scale-105 transition bg-gray-900">
            <img
              src="https://i.pinimg.com/1200x/5d/18/5f/5d185f535c48438a96e69798a3c449f5.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">Civil War</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">$10</span>
              </div>

              <p className="text-gray-400 mt-2">Ironman vs Captain America.</p>

              <div className="flex justify-between mt-4">
                <p>10% off <span className="line-through">$39</span></p>
                <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Book 6 */}
        <SwiperSlide>
          <div className="rounded-xl shadow-lg p-4 hover:scale-105 transition bg-gray-900">
            <img
              src="https://i.pinimg.com/originals/e1/fb/1a/e1fb1a35b38bafd0ff032037c67e7161.jpg"
              className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-4">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">Do More</h2>
                <span className="bg-green-500 text-black px-3 py-1 rounded-full">$29</span>
              </div>

              <p className="text-gray-400 mt-2">Do everything.</p>

              <div className="flex justify-between mt-4">
                <p>10% off <span className="line-through">$39</span></p>
                <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default Course;