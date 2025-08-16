import React, { useState } from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion"
import "react-toastify/dist/ReactToastify.css";
const onSubmit = async (event) => {
  event.preventDefault();
  toast.success("Message sent!"); // ✅ Now it works
};

// web3form
const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "7659af6b-37de-4d40-9bfe-97ab1668f4b3");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submitted Successfully")
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message);
      
      setResult("");
    }
  };

  return (
    <motion.div
    initial={{opacity:0 ,x:-200}}
            transition={{duration:1.5}}
            whileInView={{opacity: 1,x:0}}
            viewport={{once:true}}
      className="container mx-auto py-10 lg:px-32 w-full overflow-hidden"
      id="Contact"
    >
      <h1 className="text-2xl font-bold text-center sm:text-4xl mb-2">
        Contact{" "}
        <span className="underline underline-offset-4 decoration-1under font-light">
          With Us
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-12 max-w-80 mx-auto">
        Ready to make move? Let's build your future together..
      </p>

      <form onSubmit={onSubmit} className="max-w-2xl mx-auto text-gray-600 pt-8">
        <div className="flex flex-wrap">
          <div className="w-full md:w-1/2 text-left">
            Your Name
            <input
              className="w-full border border-gray-300 rounded py-3 px-4 mt-2"
              type="text"
              placeholder="your name"
              name="name"
              required
            />
          </div>
          <div className="w-full md:w-1/2 text-left md:pl-7">
            Email
            <input
              className="w-full border border-gray-300 rounded py-3 px-4 mt-2"
              type="email"
              placeholder="your email"
              name="email"
              required
            />
          </div>
        </div>

        {/* text area */}
        <div className="my-6 text-left">
          Message
          <textarea
            className="w-full border border-gray-300 rounded py-4 px-4 mt-2 resize-none"
            name="message"
            required
          ></textarea>
        </div>

        <button className="bg-blue-600 text-white py-2 px-12 mb-10 rounded">
          {result ? result : "Send Message"}
        </button>
      </form>
    </motion.div>
  );
};

export default Contact;
