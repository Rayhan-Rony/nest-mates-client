import React, { useEffect, useState } from "react";

const Faq = () => {
  const [faq, setFaq] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/faq")
      .then((res) => res.json())
      .then((data) => setFaq(data));
  }, []);
  console.log(faq);
  return (
    <div>
      <section>
        <div className="max-w-11/12 rounded-lg  mx-auto flex flex-col justify-center px-4 py-8  md:p-8 raleway">
          <h2 className="md:text-4xl text-2xl rancho font-bold text-[#F79E02] text-center mb-4">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 mb-8 md:text-center text-justify md:w-2/4 md:mx-auto text-white">
            Browse through our most frequently asked questions to find the
            information you need. If you can't find what you're looking for,
            feel free to contact us directly!It's natural to have a few queries.
            We've compiled a list of the most common questions our users ask to
            help you get started quickly and smoothly.
          </p>
          <div className="space-y-4 ">
            {faq.map((faqItem) => (
              <details
                className="w-full card bg-base-100  rounded-lg "
                key={faqItem?._id}
              >
                <summary className="px-4 py-6 mb-2 focus:outline-none focus-visible:dark:ring-violet-600">
                  {faqItem?.question}
                </summary>
                <p className="px-4 py-6 pt-0 ml-4 -mt-4 ">{faqItem?.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faq;
