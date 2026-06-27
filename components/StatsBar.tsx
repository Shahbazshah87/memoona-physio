export default function StatsBar() {
    return (
        <section className="bg-[#12211D] text-white py-10">

            <div className="max-w-7xl mx-auto grid md:grid-cols-4 text-center gap-8">

                <div>
                    <h3 className="text-3xl font-bold">4.9★</h3>
                    <p>Google Rating</p>
                </div>

                <div>
                    <h3 className="text-3xl font-bold">80+</h3>
                    <p>Patients</p>
                </div>

                <div>
                    <h3 className="text-3xl font-bold">24/7</h3>
                    <p>Available</p>
                </div>

                <div>
                    <h3 className="text-3xl font-bold">100%</h3>
                    <p>Personalized Care</p>
                </div>

            </div>
        </section>
    );
}