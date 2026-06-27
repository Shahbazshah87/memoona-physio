export default function ReviewsSection() {
  const reviews = [
    {
      name: "Ahmed K.",
      review:
        "Dr. Memoona is incredibly patient and caring. My back pain of 3 years improved significantly within just 6 sessions.",
    },
    {
      name: "Sara B.",
      review:
        "Post-surgery rehabilitation was excellent. I was able to walk normally again within five weeks.",
    },
    {
      name: "Fatima M.",
      review:
        "I brought my CP child here and the treatment approach was professional, gentle and highly effective.",
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-[#F7F2E9]">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="
            text-[#F4A124]
            font-bold
            uppercase
            tracking-[4px]
            mb-4
          ">
            Patient Reviews
          </p>

          <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            text-[#12211D]
            mb-5
          ">
            Trusted By Our Patients
          </h2>

          <div className="
            w-24
            h-1
            bg-[#F4A124]
            mx-auto
            rounded-full
          "></div>

        </div>

        <div className="
          grid
          lg:grid-cols-4
          gap-10
          items-center
        ">

          {/* Left Rating */}
          <div className="
            lg:col-span-1
            text-center
            lg:text-left
          ">

            <h1 className="
              text-7xl
              md:text-8xl
              font-bold
              text-[#1A6B5A]
            ">
              4.9
            </h1>

            <div className="
              text-[#F4A124]
              text-2xl
              my-4
            ">
              ★★★★★
            </div>

            <p className="
              text-gray-600
              text-lg
            ">
              Based on
              <span className="font-bold">
                {" "}80+ verified
              </span>
              {" "}patient reviews
            </p>

          </div>

          {/* Reviews */}
          <div className="
            lg:col-span-3
            grid
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
          ">

            {reviews.map((review, index) => (
              <div
                key={index}
                className="
                  bg-white
                  p-8
                  rounded-3xl
                  shadow-lg
                  hover:shadow-2xl
                  hover:-translate-y-2
                  transition
                  duration-300
                "
              >

                {/* Stars */}
                <div className="
                  text-[#F4A124]
                  text-xl
                  mb-5
                ">
                  ★★★★★
                </div>

                {/* Review */}
                <p className="
                  italic
                  text-gray-600
                  leading-8
                  mb-8
                ">
                  "{review.review}"
                </p>

                {/* User */}
                <div className="
                  flex
                  items-center
                  gap-4
                ">

                  <div className="
                    w-14
                    h-14
                    rounded-full
                    bg-[#1A6B5A]
                    text-white
                    flex
                    items-center
                    justify-center
                    font-bold
                    text-lg
                  ">
                    {review.name.charAt(0)}
                  </div>

                  <div>
                    <h4 className="
                      font-bold
                      text-[#12211D]
                    ">
                      {review.name}
                    </h4>

                    <p className="
                      text-sm
                      text-gray-500
                    ">
                      Verified Patient
                    </p>
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}