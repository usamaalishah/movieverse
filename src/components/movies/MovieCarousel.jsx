import MovieCard from "./MovieCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function MovieCarousel({ movies }) {
  if (movies.length === 0) {
    return <p className="text-gray-400 text-center py-12 text-lg">No movies found 🎬</p>;
  }

  return (
    <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 rounded-xl p-6 mt-8">
      <h2 className="text-white font-bold text-2xl mb-6">Your Movies</h2>
      <div className="relative">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView="auto"
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          autoplay={{ delay: 0, disableOnInteraction: false }}
          loop={movies.length > 1}
          speed={6000}
          freeMode={{ enabled: true, sticky: false }}
          className="mySwiper"
        >
          {movies.map(movie => (
            <SwiperSlide key={movie.id} style={{ width: "auto" }}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default MovieCarousel;
