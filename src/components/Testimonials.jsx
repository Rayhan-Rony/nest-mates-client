import React, { useEffect, useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { Fade } from "react-awesome-reveal";

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  useEffect(() => {
    fetch("https://nest-mates-server.vercel.app/testimonials")
      .then((res) => res.json())
      .then((data) => setTestimonials(data));
  }, []);
  const directions = ["left", "right"];
  return (
    <div>
      <section className="py-20 ">
        <div className="w-11/12 mx-auto  ">
          <h2 className="md:text-4xl text-3xl rancho font-bold text-[#F79E02] text-center mb-4">
            Hear From Our Happy Community!
          </h2>

          <p className="text-center text-lg text-base-content mb-12 max-w-2xl mx-auto opacity-80">
            Real Stories of Finding the Perfect Roommate or Home.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials?.map((testimonial, index) => (
              <Fade
                key={testimonial._id}
                direction={directions[index % directions.length]}
                duration={1000}
                delay={index * 150}
              >
                {" "}
                <div className="card bg-base-100 shadow-xl border border-base-300 transform transition duration-300 hover:scale-[1.02] hover:shadow-2xl">
                  <div className="card-body items-center text-center p-6 sm:p-8">
                    <FaQuoteLeft className="text-4xl text-base-content opacity-40 mb-4" />

                    <p className="text-base-content text-lg mb-6 leading-relaxed">
                      "{testimonial.quote}"
                    </p>

                    <div className="avatar mb-3">
                      <div className="w-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                        <img
                          src={testimonial?.avatar}
                          alt={testimonial?.author}
                        />
                      </div>
                    </div>

                    <h3 className="font-bold text-xl text-base-content">
                      {testimonial?.author}
                    </h3>
                    <p className="text-sm text-base-content opacity-70">
                      {testimonial?.location}
                    </p>
                  </div>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
