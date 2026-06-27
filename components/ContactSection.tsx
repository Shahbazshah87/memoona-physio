"use client";

import { useState } from "react";

export default function ContactSection() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        condition: "Back Pain",
        date: "",
        notes: "",
    });

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement |
            HTMLTextAreaElement |
            HTMLSelectElement
        >
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        const message = `
Hello Dr Memoona Farooq,

I would like to book an appointment.

👤 Name: ${form.name}

📞 Phone: ${form.phone}

🏥 Condition: ${form.condition}

📅 Preferred Date: ${form.date}

📝 Notes:
${form.notes}

Please confirm my appointment.
`;

        const whatsappUrl =
            `https://wa.me/923045492436?text=${encodeURIComponent(
                message
            )}`;

        window.open(whatsappUrl, "_blank");
    };

    return (
        <section id="contact" className="py-24 bg-[#F8FAF9]">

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
                        Book Appointment
                    </p>

                    <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            text-[#12211D]
            mb-5
          ">
                        Schedule Your Consultation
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
          lg:grid-cols-2
          gap-16
          items-start
        ">

                    {/* LEFT SIDE */}
                    <div>

                        <h3 className="
              text-3xl
              font-bold
              text-[#12211D]
              mb-8
            ">
                            Contact Information
                        </h3>

                        <div className="space-y-6">

                            <div className="
                bg-white
                p-6
                rounded-2xl
                shadow-lg
              ">
                                <h4 className="
                  font-bold
                  text-xl
                  mb-2
                ">
                                    📞 Phone
                                </h4>

                                <p className="text-gray-600">
                                    0304 5492436
                                </p>
                            </div>

                            <div className="
                bg-white
                p-6
                rounded-2xl
                shadow-lg
              ">
                                <h4 className="
                  font-bold
                  text-xl
                  mb-2
                ">
                                    📍 Hospital
                                </h4>

                                <p className="text-gray-600">
                                    Alqadir General Hospital,
                                    Lehtrar Road,
                                    Sanam Chowk,
                                    Khanna Dak,
                                    Islamabad
                                </p>
                            </div>

                            <div className="
                bg-white
                p-6
                rounded-2xl
                shadow-lg
              ">
                                <h4 className="
                  font-bold
                  text-xl
                  mb-2
                ">
                                    🕐 Hours
                                </h4>

                                <p className="text-gray-600">
                                    Open 24 Hours
                                </p>
                            </div>

                            <div className="
                bg-white
                p-6
                rounded-2xl
                shadow-lg
              ">
                                <h4 className="
                  font-bold
                  text-xl
                  mb-2
                ">
                                    💬 Consultation
                                </h4>

                                <p className="text-gray-600">
                                    First consultation includes
                                    complete assessment and
                                    treatment planning.
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* RIGHT FORM */}
                    <div className="
            bg-white
            p-8
            rounded-3xl
            shadow-2xl
          ">

                        <h3 className="
              text-3xl
              font-bold
              text-[#12211D]
              mb-8
            ">
                            Appointment Form
                        </h3>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >

                            {/* Name */}
                            <div>
                                <label className="
                  block
                  mb-2
                  font-medium
                ">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    className="
                    w-full
                    p-4
                    border
                    rounded-xl
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#1A6B5A]
                  "
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="
                  block
                  mb-2
                  font-medium
                ">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="03XX XXXXXXX"
                                    className="
                    w-full
                    p-4
                    border
                    rounded-xl
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#1A6B5A]
                  "
                                />
                            </div>

                            {/* Condition */}
                            <div>
                                <label className="
                  block
                  mb-2
                  font-medium
                ">
                                    Condition
                                </label>

                                <select
                                    name="condition"
                                    value={form.condition}
                                    onChange={handleChange}
                                    className="
                    w-full
                    p-4
                    border
                    rounded-xl
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#1A6B5A]
                  "
                                >
                                    <option>Back Pain</option>
                                    <option>Neck Pain</option>
                                    <option>Sports Injury</option>
                                    <option>Stroke Rehabilitation</option>
                                    <option>Post Surgery Recovery</option>
                                    <option>Women's Health</option>
                                    <option>Paediatric Physiotherapy</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            {/* Date */}
                            <div>
                                <label className="
                  block
                  mb-2
                  font-medium
                ">
                                    Preferred Date
                                </label>

                                <input
                                    type="date"
                                    name="date"
                                    value={form.date}
                                    onChange={handleChange}
                                    className="
                    w-full
                    p-4
                    border
                    rounded-xl
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#1A6B5A]
                  "
                                />
                            </div>

                            {/* Notes */}
                            <div>
                                <label className="
                  block
                  mb-2
                  font-medium
                ">
                                    Notes
                                </label>

                                <textarea
                                    rows={4}
                                    name="notes"
                                    value={form.notes}
                                    onChange={handleChange}
                                    placeholder="Describe your condition..."
                                    className="
                    w-full
                    p-4
                    border
                    rounded-xl
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#1A6B5A]
                  "
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="
                  w-full
                  bg-[#F4A124]
                  py-4
                  rounded-xl
                  font-bold
                  text-lg
                  shadow-lg
                  hover:scale-[1.02]
                  transition
                "
                            >
                                Confirm Appointment
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    );
}