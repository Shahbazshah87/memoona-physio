export default function JourneySection() {
    const steps = [
        {
            number: "01",
            icon: "🩺",
            title: "Assessment",
            desc: "Complete physical examination and diagnosis.",
        },
        {
            number: "02",
            icon: "📋",
            title: "Custom Plan",
            desc: "Personalized rehabilitation and treatment strategy.",
        },
        {
            number: "03",
            icon: "💪",
            title: "Treatment",
            desc: "Evidence-based physiotherapy sessions and exercises.",
        },
        {
            number: "04",
            icon: "⭐",
            title: "Recovery",
            desc: "Pain reduction, mobility restoration and wellness.",
        },
    ];

    return (
        <section className="bg-[#12211D] py-24 overflow-hidden">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-20">

                    <span className="text-[#F4A124] font-semibold uppercase tracking-widest">
                        Patient Journey
                    </span>

                    <h2 className="text-5xl font-bold text-white mt-4">
                        Your Recovery Process
                    </h2>

                    <div className="w-24 h-1 bg-[#F4A124] mx-auto mt-6"></div>

                    <p className="text-gray-300 mt-6 text-lg">
                        A simple and personalized approach to healing.
                    </p>

                </div>

                {/* Timeline */}
                <div className="relative">

                    {/* Horizontal line */}
                    <div className="
            hidden
            lg:block
            absolute
            top-20
            left-0
            right-0
            h-1
            bg-[#1A6B5A]
          "></div>

                    <div className="grid lg:grid-cols-4 gap-10">

                        {steps.map((step) => (
                            <div
                                key={step.number}
                                className="
                  relative
                  bg-white
                  rounded-3xl
                  p-8
                  shadow-2xl
                  text-center
                  hover:-translate-y-3
                  transition
                  duration-300
                "
                            >

                                {/* Background Number */}
                                <div className="
                  absolute
                  top-2
                  right-4
                  text-7xl
                  font-bold
                  text-gray-100
                ">
                                    {step.number}
                                </div>

                                {/* Icon */}
                                <div className="
                  w-20
                  h-20
                  rounded-full
                  bg-[#1A6B5A]
                  flex
                  items-center
                  justify-center
                  text-4xl
                  mx-auto
                  mb-6
                ">
                                    {step.icon}
                                </div>

                                {/* Title */}
                                <h3 className="
                  text-2xl
                  font-bold
                  text-[#12211D]
                  mb-4
                ">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="
                  text-gray-600
                  leading-7
                ">
                                    {step.desc}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
}