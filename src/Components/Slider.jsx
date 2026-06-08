
// وارد کردن کامپوننت‌های Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
// وارد کردن استایل‌های اصلی و ماژول‌ها
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

const MySlider = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination,Autoplay]}
      spaceBetween={20}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
      autoplay={{ delay: 2000, disableOnInteraction: false }} 
   className="my-minimal-slider"
    >
      <SwiperSlide>
        <div className="slide-item">اسلاید ۱</div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="slide-item">اسلاید ۲</div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="slide-item">اسلاید ۳</div>
      </SwiperSlide>
    </Swiper>
  );
};

export default MySlider;
