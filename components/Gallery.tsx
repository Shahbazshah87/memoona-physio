export default function Gallery() {
    const images = [
        {
            src: "/doctor1.jpg",
            title: "Dr Memoona Farooq",
        },
        {
            src: "/clinic.jpg",
            title: "Clinic Environment",
        },
        {
            src: "/therapy1.jpg",
            title: "Physiotherapy Session",
        },
        {
            src: "/therapy2.jpg",
            title: "Rehabilitation Care",
        },
        {
            src: "/certificate.png",
            title: "Professional Certification",
        },
    ];

    return (
        <section id="gallery" className="py-24 bg-white">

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
                        Gallery
                    </p>

                    <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            text-[#12211D]
            mb-5
          ">
                        Clinic & Treatment Gallery
                    </h2>

                    <div className="
            w-24
            h-1
            bg-[#F4A124]
            mx-auto
            rounded-full
          "></div>

                </div>

                {/* Gallery Grid */}
                <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-8
        ">

                    {images.map((image, index) => (
                        <div
                            key={index}
                            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                shadow-xl
                hover:shadow-2xl
                transition
                duration-300
              "
                        >

                            <img
                                src={image.src}
                                alt={image.title}
                                className="
                  w-full
                  h-[320px]
                  object-cover
                  group-hover:scale-110
                  transition
                  duration-500
                "
                            />

                            {/* Overlay */}
                            <div className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/80
                via-black/20
                to-transparent
                opacity-0
                group-hover:opacity-100
                transition
                duration-300
              ">

                                <div className="
                  absolute
                  bottom-6
                  left-6
                  text-white
                ">
                                    <h3 className="
                    text-xl
                    font-bold
                  ">
                                        {image.title}
                                    </h3>
                                </div>

                            </div>

                        </div>
                    ))}

                </div>

                {/* Bottom Stats */}
                <div className="
          mt-20
          grid
          grid-cols-2
          md:grid-cols-4
          gap-6
        ">

                    <div className="
            bg-[#F8FAF9]
            p-8
            rounded-2xl
            text-center
          ">
                        <h3 className="
              text-4xl
              font-bold
              text-[#1A6B5A]
            ">
                            80+
                        </h3>

                        <p className="text-gray-600">
                            Happy Patients
                        </p>
                    </div>

                    <div className="
            bg-[#F8FAF9]
            p-8
            rounded-2xl
            text-center
          ">
                        <h3 className="
              text-4xl
              font-bold
              text-[#1A6B5A]
            ">
                            4.9★
                        </h3>

                        <p className="text-gray-600">
                            Google Rating
                        </p>
                    </div>

                    <div className="
            bg-[#F8FAF9]
            p-8
            rounded-2xl
            text-center
          ">
                        <h3 className="
              text-4xl
              font-bold
              text-[#1A6B5A]
            ">
                            24/7
                        </h3>

                        <p className="text-gray-600">
                            Available
                        </p>
                    </div>

                    <div className="
            bg-[#F8FAF9]
            p-8
            rounded-2xl
            text-center
          ">
                        <h3 className="
              text-4xl
              font-bold
              text-[#1A6B5A]
            ">
                            DPT
                        </h3>

                        <p className="text-gray-600">
                            SZABIST
                        </p>
                    </div>

                </div>

            </div>

        </section>
    );
}