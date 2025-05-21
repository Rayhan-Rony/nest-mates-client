// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowRight } from "react-icons/fa";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { EffectFade, Autoplay, Pagination, Navigation } from "swiper/modules";

const Banner = () => {
  return (
    <div className="relative">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        effect={"fade"}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[EffectFade, Autoplay, Pagination, Navigation]}
        className="mySwiper w-full md:h-[calc(100vh-66px)] lg:h-[calc(100vh-66px)] h-[500px]"
      >
        <SwiperSlide>
          <img
            className="w-full h-full"
            src="https://i.ibb.co/M5gJ6vWv/1.jpg"
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full h-full"
            src="https://i.ibb.co/ycF1qfT8/2.jpg"
            alt=""
          />{" "}
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full h-full"
            src="https://i.ibb.co/r2636qZC/3.jpg"
            alt=""
          />{" "}
        </SwiperSlide>

        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        <div className="absolute inset-0 z-20 text-center p-4 flex items-center md:gap-12 gap-3 flex-col justify-center ">
          <h2
            className={`text-3xl md:text-5xl font-bold mb-4 rancho text-[#F79E02] `}
          >
            Connect. Match. Move In
          </h2>
          <p
            className={`text-base md:text-xl text-white text-center raleway w-3/4`}
          >
            Join a vibrant community of individuals ready to find their next
            great living partner. Whether you're searching for an empty room or
            the perfect housemate, our platform makes it easy to connect with
            verified profiles. Create your free profile today and unlock a world
            of housing possibilities.
          </p>
          <div className="md:w-1/2  w-full relative">
            <input
              type="text"
              placeholder="Search location "
              className="bg-white focus:outline-none md:p-5 py-2 px-4 w-full rounded-4xl"
            />
            <FaArrowRight className="absolute md:top-5 top-3 hover:right-4 right-5 md:size-6 size-4 " />
          </div>
        </div>
      </Swiper>
    </div>
  );
};

export default Banner;
