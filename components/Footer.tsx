export default function Footer() {
  return (
    <footer className="bg-[#12211D] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-12
        ">

          {/* Brand */}
          <div>

            <h2 className="
              text-3xl
              font-bold
              mb-4
            ">
              Dr Memoona Farooq
            </h2>

            <p className="
              text-[#F4A124]
              mb-6
            ">
              Doctor of Physical Therapy
            </p>

            <p className="
              text-gray-400
              leading-7
            ">
              Helping patients recover from
              pain, injuries, mobility disorders
              and rehabilitation through
              evidence-based physiotherapy.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="
              text-xl
              font-bold
              mb-6
            ">
              Quick Links
            </h3>

            <div className="
              flex
              flex-col
              gap-4
              text-gray-400
            ">

              <a
                href="#home"
                className="hover:text-[#F4A124] transition"
              >
                Home
              </a>

              <a
                href="#about"
                className="hover:text-[#F4A124] transition"
              >
                About
              </a>

              <a
                href="#services"
                className="hover:text-[#F4A124] transition"
              >
                Services
              </a>

              <a
                href="#gallery"
                className="hover:text-[#F4A124] transition"
              >
                Gallery
              </a>

              <a
                href="#contact"
                className="hover:text-[#F4A124] transition"
              >
                Contact
              </a>

            </div>

          </div>

          {/* Services */}
          <div>

            <h3 className="
              text-xl
              font-bold
              mb-6
            ">
              Treatments
            </h3>

            <div className="
              flex
              flex-col
              gap-4
              text-gray-400
            ">

              <p>Spine & Back Pain</p>

              <p>Sports Rehabilitation</p>

              <p>Stroke Rehabilitation</p>

              <p>Post Surgery Recovery</p>

              <p>Women's Health</p>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="
              text-xl
              font-bold
              mb-6
            ">
              Contact
            </h3>

            <div className="
              flex
              flex-col
              gap-5
              text-gray-400
            ">

              <div>
                <p className="text-[#F4A124]">
                  Phone
                </p>

                <p>
                  0304 5492436
                </p>
              </div>

              <div>
                <p className="text-[#F4A124]">
                  Hospital
                </p>

                <p>
                  Alqadir General Hospital,
                  Islamabad
                </p>
              </div>

              <div>
                <p className="text-[#F4A124]">
                  Hours
                </p>

                <p>
                  Open 24 Hours
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="
        border-t
        border-white/10
      ">

        <div className="
          max-w-7xl
          mx-auto
          px-6
          py-6
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-4
        ">

          <p className="text-gray-400">
            © 2026 Dr Memoona Farooq.
            All Rights Reserved.
          </p>

          <div className="
            flex
            gap-6
            text-[#F4A124]
            text-xl
          ">
            <span>★</span>
            <span>★</span>
            <span>★</span>
          </div>

        </div>

      </div>

    </footer>
  );
}