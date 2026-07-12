import { useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";

export default function Contact() {

    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                "YOUR_SERVICE_ID",
                "YOUR_TEMPLATE_ID",
                form.current,
                "YOUR_PUBLIC_KEY"
            )
            .then(() => {
                alert("Message Sent Successfully ✅");
                form.current.reset();
            })
            .catch((error) => {
                alert("Failed ❌");
                console.log(error);
            });
    };
    return (
        <section
            id="contact"
            className="relative overflow-hidden py-28 bg-[#050816]"
        >
            {/* Background Glow */}

            <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[130px] rounded-full" />

            <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-[130px] rounded-full" />

            <div className="relative max-w-7xl mx-auto px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .7 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">

                        CONTACT

                    </p>

                    <h2 className="mt-5 text-5xl md:text-6xl font-bold text-white">

                        Let's Work Together

                    </h2>

                    <p className="mt-7 max-w-3xl mx-auto text-slate-400 leading-8">

                        I'm currently looking for React Developer,
                        Frontend Developer and MERN opportunities.

                        Feel free to contact me anytime.

                    </p>

                </motion.div>

                {/* Main Grid */}

                <div className="grid lg:grid-cols-2 gap-14 mt-20">

                    {/* LEFT SIDE */}

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: .8 }}
                        viewport={{ once: true }}
                    >

                        <h3 className="text-3xl font-bold text-white">

                            Contact Information

                        </h3>

                        <p className="text-slate-400 mt-5 leading-8">

                            If you have any project idea, internship,
                            freelance work or job opportunity,
                            let's connect.

                        </p>

                        {/* Email */}

                        <div className="mt-10 space-y-6">

                            <div className="flex items-center gap-5 bg-white/5 border border-slate-700 rounded-2xl p-5 hover:border-cyan-400 duration-300">

                                <div className="w-14 h-14 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl">

                                    <FaEnvelope />

                                </div>

                                <div>

                                    <p className="text-slate-400">

                                        Email

                                    </p>

                                    <h4 className="text-white font-semibold">

                                        ganjisantosh75@gmail.com

                                    </h4>

                                </div>

                            </div>

                            {/* Phone */}

                            <div className="flex items-center gap-5 bg-white/5 border border-slate-700 rounded-2xl p-5 hover:border-cyan-400 duration-300">

                                <div className="w-14 h-14 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl">

                                    <FaPhoneAlt />

                                </div>

                                <div>

                                    <p className="text-slate-400">

                                        Phone

                                    </p>

                                    <h4 className="text-white font-semibold">

                                        +91 9313525208

                                    </h4>

                                </div>

                            </div>

                            {/* Location */}

                            <div className="flex items-center gap-5 bg-white/5 border border-slate-700 rounded-2xl p-5 hover:border-cyan-400 duration-300">

                                <div className="w-14 h-14 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl">

                                    <FaMapMarkerAlt />

                                </div>

                                <div>

                                    <p className="text-slate-400">

                                        Location

                                    </p>

                                    <h4 className="text-white font-semibold">

                                        Dindoli, Surat, Gujarat, India

                                    </h4>

                                </div>

                            </div>

                        </div>

                        {/* Social Icons */}

                        <div className="flex gap-5 mt-10">

                            <a
                                href="#"
                                className="w-14 h-14 rounded-full bg-white/5 border border-slate-700 flex items-center justify-center text-2xl text-white hover:bg-cyan-500 hover:border-cyan-500 duration-300"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="#"
                                className="w-14 h-14 rounded-full bg-white/5 border border-slate-700 flex items-center justify-center text-2xl text-white hover:bg-cyan-500 hover:border-cyan-500 duration-300"
                            >
                                <FaLinkedin />
                            </a>

                        </div>

                    </motion.div>

                    {/* RIGHT SIDE */}

                    {/* <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: .8 }}
                        viewport={{ once: true }}
                        className="bg-white/5 border border-slate-700 rounded-3xl p-8 backdrop-blur-xl"> */}
                    
                        {/* <form className="space-y-6"> */}

                            {/* Name */}

                            {/* <div>

                                <label className="block text-slate-300 mb-2">

                                    Full Name

                                </label>

                                <input
                                    type="text"
                                    name="user_name"
                                    placeholder="Enter your name"
                                    className="w-full rounded-xl border border-slate-700 bg-[#0b1120] px-5 py-4 text-white outline-none transition duration-300 focus:border-cyan-400"
                                />

                            </div> */}

                            {/* Email */}

                            {/* <div>

                                <label className="block text-slate-300 mb-2">

                                    Email Address

                                </label>

                                <input
                                    type="email"
                                    name="user_email"
                                    placeholder="Enter your email"
                                    className="w-full rounded-xl border border-slate-700 bg-[#0b1120] px-5 py-4 text-white outline-none transition duration-300 focus:border-cyan-400"
                                />

                            </div> */}

                            {/* Subject */}

                            {/* <div>

                                <label className="block text-slate-300 mb-2">

                                    Subject

                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="Project Discussion"
                                    className="w-full rounded-xl border border-slate-700 bg-[#0b1120] px-5 py-4 text-white outline-none transition duration-300 focus:border-cyan-400"
                                />

                            </div> */}

                            {/* Message

                            <div>

                                <label className="block text-slate-300 mb-2">

                                    Message

                                </label>

                                <textarea
                                    rows="6"
                                    name="message"
                                    placeholder="Write your message..."
                                    className="w-full resize-none rounded-xl border border-slate-700 bg-[#0b1120] px-5 py-4 text-white outline-none transition duration-300 focus:border-cyan-400"
                                ></textarea> */}

                            {/* </div>

                            Button

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-cyan-500 py-4 text-lg font-semibold text-slate-950 transition duration-300 hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.45)]"
                            >
                                Send Message 🚀 */}
                            {/* </button> */}

                        {/* </form> */}

                    {/* </motion.div> */}

                </div>

            </div>

        </section>
    );
}
