import { Pagination, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import logInImage1 from "../assets/img1.jpg";
import logInImage2 from "../assets/img2.jpg";
import logInImage3 from "../assets/img3.jpg";
const LoginRightImgs = () => {
  return (
    <div id="right-imgs" className="w-[50%] h-full bg-gray-300 flex">
      <Swiper
        className="w-full h-full"
        modules={[Pagination, A11y, Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        autoplay={{
          delay: 3000, // ⏱️ كل 3 ثواني يقلب
          disableOnInteraction: false, // يفضل شغال حتى لو المستخدم عمل drag
        }}
      >
        <SwiperSlide>
          <div className="flex items-center justify-center h-full text-white text-2xl">
            <img
              src={logInImage1}
              className="w-full h-full object-cover object-center"
              alt="logImgs"
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="flex items-center justify-center h-full  text-white text-2xl">
            <img
              src={logInImage2}
              className="w-full h-full object-cover object-center"
              alt="logImgs"
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="flex items-center justify-center h-full b text-white text-2xl">
            <img
              src={logInImage3}
              className="w-full h-full object-cover object-center"
              alt="logImgs"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default LoginRightImgs;
