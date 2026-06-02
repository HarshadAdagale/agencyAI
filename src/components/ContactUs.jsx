import React, {useState} from 'react';
import Title from "./Title.jsx";
import assets from "../assets/assets.js";
import toast from "react-hot-toast";
import { motion } from "motion/react"

const ContactUs = () => {

    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();

        try {
            const formData = new FormData(event.target);
            formData.append("access_key", "3b3e6d59-c991-4758-bf5b-62d0a616eb71");

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (data.success) {
                toast.success("Thank you for your message!");
                event.target.reset(); // clears form after successful submit
            } else {
                toast.error(data.message || "Something went wrong. Please try again later.");
            }

        } catch (error) {
            console.error(error);
            toast.error("Something went wrong. Please try again later.");
        }
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{once: true}}
            transition={{staggerChildren: 0.2}}
            id="contact-us" className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white">
            <Title title="Reach out to us" desc="We'd love to hear from you. Get in touch with us today!"/>

            <motion.form
                initial={{opacity: 0, y: 30}}
                whileInView={{opacity: 1, y: 0}}
                transition={{duration: 0.5, delay: 0.4}}
                viewport={{once: true}}
                onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full">
                <div>
                    <p className="mb-2 text-sm font-medium">Your name</p>
                    <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
                        <img src={assets.person_icon}/>
                        <input name="name" required type="text" placeholder="Enter your name..." className="w-full p-3 text-sm outline-none"/>
                    </div>
                </div>

                <div>
                    <p className="mb-2 text-sm font-medium">Email Id</p>
                    <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
                        <img src={assets.email_icon}/>
                        <input name="email" required type="email" placeholder="Enter your email..." className="w-full p-3 text-sm outline-none"/>
                    </div>
                </div>
                <div className="col-span-2">
                    <p className="mb-2 text-sm font-medium">Message</p>
                    <textarea name="message" required rows={8} placeholder="Enter your message..."
                    className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600"/>
                </div>
                <button type="submit" className="w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full
                cursor-pointer hover:scale-103 transition-all">
                    Submit <img src={assets.arrow_icon} className="w-4"/>
                </button>
            </motion.form>

        </motion.div>
    );
};

export default ContactUs;