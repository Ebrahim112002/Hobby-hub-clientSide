import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Navigation, Pagination, Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const Banner = () => {
  return (
    <div className="my-10 w-[90%] mx-auto">
      <Swiper
        modules={[Navigation, Pagination, A11y, Autoplay, Scrollbar]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={20}
        centeredSlides={true}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 1 },
          1024: { slidesPerView: 2 },
        }}
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="swiper-slide slide-content relative rounded-xl overflow-hidden shadow-md">
            <img
              src="https://i.ibb.co/XxpY1K0T/2148422181.jpg"
              alt="Slide 1"
              className="w-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-black/40  flex items-center justify-center  rounded-xl">
              <div className='flex flex-col text-[#0F172A] items-center justify-center font-medium p-2 py-4 rounded-2xl text-2xl bg-white/40 '>
                <h2 className=" md:text-2xl text-center mb-5 px-4 ">
                  Where Do You Draw the Line Between a Job and a Hobby?
                </h2>
                <p className=" text-sm md:text-base mt-2 text-center max-w-md px-4">
                  Explore how your passion can shape your path — and how blurring the lines between work and hobby can lead to a more fulfilling life.
                </p>
              </div>


            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="swiper-slide slide-content relative rounded-xl overflow-hidden shadow-md">
            <img
              src="https://i.ibb.co/qY2q6pZR/2148422221.jpg"
              alt="Slide 2"
              className="w-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-black/50  flex flex-col items-center justify-center rounded-xl">
              <div className='flex flex-col text-[#0F172A] items-center justify-center font-medium p-2 py-4 rounded-2xl text-2xl bg-white/40 '>
                <h2 className=" md:text-2xl text-center mb-5 px-4 ">
                  Finding Passion in Your Daily Grind
                </h2>
                <p className=" text-sm md:text-base mt-2 text-center max-w-md px-4">
                  Discover inspiration in the everyday. Even your daily grind can become a source of purpose when passion finds a place in your routine.
                </p>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="swiper-slide slide-content relative rounded-xl overflow-hidden shadow-md">
            <img
              src="https://i.ibb.co/S7ccFpjq/1480.jpg"
              alt="Slide 3"
              className="w-full  object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-black/50  flex flex-col items-center justify-center rounded-xl">
              <div className='flex flex-col text-[#0F172A] items-center justify-center font-medium p-2 py-4 rounded-2xl text-2xl bg-white/40 '>
                <h2 className=" md:text-2xl text-center mb-5 px-4 ">
                  Turn Your Hobby Into Something More
                </h2>
                <p className=" text-sm md:text-base mt-2 text-center max-w-md px-4">
                  Your hobby has potential. Learn how to turn small sparks of interest into something meaningful, whether personal or professional.
                </p>
              </div>


            </div>
          </div>
        </SwiperSlide>

        {/* Slide 4 */}
        <SwiperSlide>
          <div className="swiper-slide slide-content relative rounded-xl overflow-hidden shadow-md">
            <img
              src="https://i.ibb.co/FkKdvBZc/2149726719.jpg"
              alt="Slide 4"
              className="w-full  object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center rounded-xl">
              <div className='flex flex-col text-[#0F172A] items-center justify-center font-medium p-2 py-4 rounded-2xl text-2xl bg-white/40 '>
                <h2 className=" md:text-2xl text-center mb-5 px-4 ">
                  Creative Balance: Work Meets Hobby
                </h2>
                <p className=" text-sm md:text-base mt-2 text-center max-w-md px-4">
                  Balance is possible. See how creatives are merging work with their hobbies to build lives that reflect both purpose and passion.
                </p>
              </div>




            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;
