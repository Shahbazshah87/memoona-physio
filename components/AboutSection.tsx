export default function AboutSection() {
    return (
        <section id="about" className="py-20 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT IMAGE */}
                    <div className="relative">

                        {/* Background Glow */}
                        <div className="
              absolute
              -top-8
              -left-8
              w-64
              h-64
              bg-[#F4A124]
              opacity-20
              rounded-full
              blur-3xl
            "></div>

                        <img
                            src="/therapy2.jpg"
                            alt="Physiotherapy"
                            className="
                relative
                z-10
                w-full
                rounded-[30px]
                shadow-2xl
                object-cover
              "
                        />

                    </div>

                    {/* RIGHT CONTENT */}
                    <div>

                        {/* Small Heading */}
                        <p className="
              text-[#F4A124]
              font-bold
              uppercase
              tracking-[4px]
              mb-4
            ">
                            About Dr Memoona
                        </p>

                        {/* Main Heading */}
                        <h2 className="
              text-4xl
              md:text-5xl
              font-bold
              text-[#12211D]
              mb-6
            ">
                            A Physiotherapist
                            Who Listens
                        </h2>

                        {/* Accent Line */}
                        <div className="
              w-24
              h-1
              bg-[#F4A124]
              rounded-full
              mb-8
            "></div>

                        {/* Description */}
                        <p className="
              text-gray-600
              text-lg
              leading-8
              mb-10
            ">
                            Dr Memoona Farooq is a dedicated
                            physiotherapist committed to helping
                            patients recover from pain,
                            injuries, mobility disorders and
                            post-surgical rehabilitation through
                            evidence-based physiotherapy and
                            personalized treatment plans.
                        </p>

                        {/* Cards */}
                        <div className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
            ">

                            {/* Card */}
                            <div className="
                bg-[#F8FAF9]
                p-6
                rounded-2xl
                shadow-md
                hover:shadow-xl
                transition
              ">
                                <div className="text-3xl mb-3">
                                    🎓
                                </div>

                                <h3 className="
                  font-bold
                  text-lg
                  mb-2
                ">
                                    DPT from SZABIST
                                </h3>

                                <p className="text-gray-600">
                                    Professional education in
                                    physiotherapy.
                                </p>
                            </div>

                            {/* Card */}
                            <div className="
                bg-[#F8FAF9]
                p-6
                rounded-2xl
                shadow-md
                hover:shadow-xl
                transition
              ">
                                <div className="text-3xl mb-3">
                                    🏥
                                </div>

                                <h3 className="
                  font-bold
                  text-lg
                  mb-2
                ">
                                    Alqadir Hospital
                                </h3>

                                <p className="text-gray-600">
                                    Islamabad physiotherapy care.
                                </p>
                            </div>

                            {/* Card */}
                            <div className="
                bg-[#F8FAF9]
                p-6
                rounded-2xl
                shadow-md
                hover:shadow-xl
                transition
              ">
                                <div className="text-3xl mb-3">
                                    ⭐
                                </div>

                                <h3 className="
                  font-bold
                  text-lg
                  mb-2
                ">
                                    4.9 Google Rating
                                </h3>

                                <p className="text-gray-600">
                                    80+ verified patient reviews.
                                </p>
                            </div>

                            {/* Card */}
                            <div className="
                bg-[#F8FAF9]
                p-6
                rounded-2xl
                shadow-md
                hover:shadow-xl
                transition
              ">
                                <div className="text-3xl mb-3">
                                    🕐
                                </div>

                                <h3 className="
                  font-bold
                  text-lg
                  mb-2
                ">
                                    Open 24 Hours
                                </h3>

                                <p className="text-gray-600">
                                    Available for patient care.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}