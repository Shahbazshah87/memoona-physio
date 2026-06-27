export default function ServicesSection() {
  const services = [
    {
      icon: "🦴",
      title: "Spine & Back Pain",
      desc: "Treatment for back pain, posture correction and spinal rehabilitation.",
    },
    {
      icon: "🏃",
      title: "Sports Rehabilitation",
      desc: "Recovery programs for sports injuries and muscle rehabilitation.",
    },
    {
      icon: "🔧",
      title: "Post-Surgery Recovery",
      desc: "Personalized rehabilitation after surgeries and procedures.",
    },
    {
      icon: "🧠",
      title: "Neurological Physiotherapy",
      desc: "Stroke, nerve injuries and neurological rehabilitation.",
    },
    {
      icon: "👶",
      title: "Paediatric Physiotherapy",
      desc: "Specialized physiotherapy care for children.",
    },
    {
      icon: "🌸",
      title: "Women's Health",
      desc: "Women's physiotherapy and rehabilitation services.",
    },
    {
      icon: "👴",
      title: "Geriatric Care",
      desc: "Physiotherapy care for elderly patients and mobility issues.",
    },
    {
      icon: "🫁",
      title: "Chest Physiotherapy",
      desc: "Respiratory rehabilitation and breathing therapy.",
    },
    {
      icon: "💰",
      title: "Affordable Sessions",
      desc: "Quality physiotherapy treatment at affordable rates.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#F8FAF9]">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="
            text-[#F4A124]
            font-bold
            uppercase
            tracking-[4px]
            mb-4
          ">
            Our Services
          </p>

          <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            text-[#12211D]
            mb-5
          ">
            Expert Physiotherapy Services
          </h2>

          <div className="
            w-24
            h-1
            bg-[#F4A124]
            mx-auto
            rounded-full
          "></div>

        </div>

        {/* Grid */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
        ">

          {services.map((service, index) => (
            <div
              key={index}
              className="
                bg-white
                p-8
                rounded-3xl
                shadow-lg
                hover:shadow-2xl
                hover:-translate-y-3
                hover:border-[#1A6B5A]
                border-2
                border-transparent
                transition
                duration-300
              "
            >

              {/* Icon */}
              <div className="
                text-5xl
                mb-6
                transition
                hover:scale-110
              ">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="
                text-2xl
                font-bold
                text-[#12211D]
                mb-4
              ">
                {service.title}
              </h3>

              {/* Description */}
              <p className="
                text-gray-600
                leading-7
              ">
                {service.desc}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}