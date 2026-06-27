export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[#F7F2E9] min-h-screen flex items-center pt-28 pb-16"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>

            {/* Rating Badge */}
            <div className="
              inline-flex
              items-center
              gap-2
              bg-white
              px-5
              py-3
              rounded-full
              shadow-md
              mb-8
            ">
              <span className="text-[#F4A124]">★</span>

              <span className="font-semibold text-gray-700">
                4.9 Google Rating • 80+ Reviews
              </span>
            </div>

            {/* Heading */}
            <h1 className="
              text-5xl
              md:text-6xl
              lg:text-7xl
              font-bold
              leading-tight
              text-[#12211D]
              mb-6
            ">
              Expert
              <span className="text-[#1A6B5A]">
                {" "}Physiotherapy
              </span>
              <br />
              Care & Rehabilitation
            </h1>

            {/* Description */}
            <p className="
              text-lg
              md:text-xl
              text-gray-600
              leading-8
              mb-10
              max-w-xl
            ">
              Professional physiotherapy,
              rehabilitation and pain management
              services by
              <strong> Dr Memoona Farooq (DPT)</strong>,
              helping patients recover,
              regain mobility and live pain-free.
            </p>

            {/* Buttons */}
            <div className="
              flex
              flex-col
              sm:flex-row
              gap-4
            ">

              <a
                href="#contact"
                className="
                  bg-[#1A6B5A]
                  text-white
                  px-8
                  py-4
                  rounded-full
                  font-semibold
                  text-center
                  hover:bg-[#145445]
                  transition
                "
              >
                Book Appointment
              </a>

              <a
                href="#services"
                className="
                  border-2
                  border-[#1A6B5A]
                  text-[#1A6B5A]
                  px-8
                  py-4
                  rounded-full
                  font-semibold
                  text-center
                  hover:bg-[#1A6B5A]
                  hover:text-white
                  transition
                "
              >
                Our Services
              </a>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="
            flex
            justify-center
            lg:justify-end
          ">

            <div className="
              relative
              w-[320px]
              h-[420px]
              md:w-[420px]
              md:h-[520px]
            ">



              {/* Doctor Image */}
              <img
                src="/doctor1.jpg"
                alt="Dr Memoona Farooq"
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  object-cover
                  object-[65%_center]
                  rounded-[40px]
                  shadow-2xl
                "
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}