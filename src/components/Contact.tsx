"use client"

import { useState } from "react";
import { Asterisk, ArrowUpRight, Mail, Phone, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { ContactModal } from "@/components/contact-modal";
import { config } from "@/lib/config";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#8875B2]">
      <Asterisk size={16} />
      {children}
    </div>
  );
}

export default function Contact() {
    const [sending, setSending] = useState(false);
      const [success, setSuccess] = useState(false);
      const [erro, setErro] = useState("");
      const [showModal, setShowModal] = useState(false);
      const [modalType, setModalType] = useState<"success" | "error">("success");
      const [modalMessage, setModalMessage] = useState("");
      const [fieldErrors, setFieldErrors] = useState({
        name: "",
        whatsapp: "",
        message: "",
      });

      const validateName = (name: string): boolean => {
        return /^[a-zA-Z\sáàâãéèêíïóôõöúçñÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇÑ'-]+$/.test(name);
      };

      const validatePhone = (phone: string): boolean => {
        return /^[\d\s\(\)\+\-]+$/.test(phone);
      };

      const validateMessage = (message: string): boolean => {
        return !/^\d/.test(message.trim());
      };

      async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setSending(true);
        setSuccess(false);
        setErro("");
        setFieldErrors({ name: "", whatsapp: "", message: "" });

        const form = e.currentTarget;
        const formData = new FormData(form);

        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const whatsapp = formData.get("whatsapp") as string;
        const message = formData.get("message") as string;

        // Validate name
        if (!validateName(name)) {
          setFieldErrors(prev => ({ ...prev, name: "Name should contain only letters" }));
          setSending(false);
          return;
        }

        // Validate phone
        if (!validatePhone(whatsapp)) {
          setFieldErrors(prev => ({ ...prev, whatsapp: "Phone should contain only numbers" }));
          setSending(false);
          return;
        }

        // Validate message
        if (!validateMessage(message)) {
          setFieldErrors(prev => ({ ...prev, message: "Message cannot start with numbers" }));
          setSending(false);
          return;
        }

        const dados = {
          name,
          email,
          whatsapp,
          message,
        };

        console.log("Enviando dados:", dados);
    
        try {
          const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(dados),
          });

          if (response.ok) {
            setSuccess(true);
            form.reset();
            setModalType("success");
            setModalMessage("Thank you for reaching out! I'll get back to you as soon as possible.");
            setShowModal(true);
          } else {
            const errorData = await response.json();
            setErro(errorData.error || "Failed to send message. Please try again.");
            setModalType("error");
            setModalMessage(errorData.error || "Failed to send message. Please try again.");
            setShowModal(true);
          }
        } catch (error) {
          setErro("An error occurred. Please try again.");
          setModalType("error");
          setModalMessage("An error occurred. Please try again or contact me directly via email.");
          setShowModal(true);
        } finally {
          setSending(false);
        }
      }
      
    return(
        <section id="contact" className="px-6 pb-20 md:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#E9E2F2] px-8 py-16 md:px-14 md:py-20">

          <Asterisk className="absolute -right-8 -top-12 h-64 w-64 text-[#D8CBEA]" />

          <div className="relative z-10">

            {/* HEADER */}
            <SectionLabel>LET'S CONNECT</SectionLabel>

            <div className="mt-6 mb-14 max-w-2xl">
              <h2 className="text-5xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
                Have an idea?
                <br />
                Let's make it{" "}
                <span className="font-serif italic text-[#8875B2]">
                  happen.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-7 text-[#71697D]">
                Whether you're looking for a developer to join your team
                or someone to bring your website idea to life, I'd love
                to hear from you.
              </p>
            </div>

            {/* CONTENT */}
            <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">

              {/* CONTACT INFORMATION */}
              <div className="flex flex-col justify-between">

                <div>
                  <h3 className="text-lg font-semibold">
                    Get in touch
                  </h3>

                  <p className="mt-3 max-w-xs text-xs leading-6 text-[#71697D]">
                    Feel free to reach out. I'm always open to discussing
                    new opportunities, collaborations and interesting projects.
                  </p>

                  <div className="mt-10 space-y-7">

                    {/* EMAIL */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-[#8875B2]">
                        <Mail size={19} />
                      </div>

                      <div>
                        <p className="text-[10px] font-bold tracking-widest text-[#8875B2]">
                          EMAIL
                        </p>
                        <a
                          href={`mailto:${config.email}`}
                          className="mt-2 block text-sm font-medium hover:text-[#8875B2]"
                        >
                          {config.email}
                        </a>
                      </div>
                    </div>

                    {/* PHONE */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-[#8875B2]">
                        <Phone size={19} />
                      </div>

                      <div>
                        <p className="text-[10px] font-bold tracking-widest text-[#8875B2]">
                          PHONE / WHATSAPP
                        </p>
                        <a
                          href={`https://wa.me/${config.whatsapp}`}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 block text-sm font-medium hover:text-[#8875B2]"
                        >
                          +55 (19) 99754-4434
                        </a>
                      </div>
                    </div>

                    {/* LOCATION */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-[#8875B2]">
                        <MapPin size={19} />
                      </div>

                      <div>
                        <p className="text-[10px] font-bold tracking-widest text-[#8875B2]">
                          LOCATION
                        </p>
                        <p className="mt-2 text-sm font-medium">
                          Piracicaba, São Paulo, Brazil
                        </p>
                        <p className="mt-1 text-[11px] text-[#817B87]">
                          Available for remote opportunities
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* SOCIAL LINKS */}
                <div className="mt-14 border-t border-[#CFC4DC] pt-7">
                  <p className="mb-4 text-[10px] font-bold tracking-widest text-[#71697D]">
                    FIND ME ONLINE
                  </p>

                  <div className="flex gap-3">

                    <a
                      href={config.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 border border-[#BFB2D0] px-4 py-3 text-xs font-medium transition hover:bg-[#25232A] hover:text-white"
                    >
                      <FaGithub size={16} />
                      GitHub
                      <ArrowUpRight size={13} />
                    </a>

                    <a
                      href={config.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 border border-[#BFB2D0] px-4 py-3 text-xs font-medium transition hover:bg-[#25232A] hover:text-white"
                    >
                      <FaLinkedinIn size={16} />
                      LinkedIn
                      <ArrowUpRight size={13} />
                    </a>

                  </div>
                </div>
              </div>

              {/* CONTACT FORM */}
              <div className="bg-white p-7 md:p-10">

                <div className="mb-8">
                  <h3 className="text-xl font-semibold">
                    Send me a message
                  </h3>
                  <p className="mt-2 text-xs text-[#817B87]">
                    Fill out the form below and I'll get back to you.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >

                  {/* NAME + EMAIL */}
                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-[10px] font-bold tracking-widest"
                      >
                        YOUR NAME *
                      </label>

                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="John Smith"
                        required
                        className={`w-full border bg-[#FAF9FB] px-4 py-4 text-xs outline-none transition placeholder:text-[#AAA4AF] focus:border-[#9884BD] ${
                          fieldErrors.name ? "border-red-500" : "border-[#E5E0E9]"
                        }`}
                      />
                      {fieldErrors.name && (
                        <p className="mt-1 text-[10px] text-red-500">{fieldErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-[10px] font-bold tracking-widest"
                      >
                        YOUR EMAIL *
                      </label>

                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="john@email.com"
                        required
                        className="w-full border border-[#E5E0E9] bg-[#FAF9FB] px-4 py-4 text-xs outline-none transition placeholder:text-[#AAA4AF] focus:border-[#9884BD]"
                      />
                    </div>

                  </div>

                  {/* SUBJECT */}
                  <div>
                    <label
                      htmlFor="whatsapp"
                      className="mb-2 block text-[10px] font-bold tracking-widest"
                    >
                      WhatsApp
                    </label>

                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      placeholder="(00) 00000-0000"
                      required
                      className={`w-full appearance-none border bg-[#FAF9FB] px-4 py-4 text-xs text-[#716C76] outline-none focus:border-[#9884BD] ${
                        fieldErrors.whatsapp ? "border-red-500" : "border-[#E5E0E9]"
                      }`}
                    />
                    {fieldErrors.whatsapp && (
                      <p className="mt-1 text-[10px] text-red-500">{fieldErrors.whatsapp}</p>
                    )}
                  </div>

                  {/* MESSAGE */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-[10px] font-bold tracking-widest"
                    >
                      YOUR MESSAGE *
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell me a little about your project or opportunity..."
                      required
                      className={`w-full resize-none border bg-[#FAF9FB] px-4 py-4 text-xs leading-6 outline-none transition placeholder:text-[#AAA4AF] focus:border-[#9884BD] ${
                        fieldErrors.message ? "border-red-500" : "border-[#E5E0E9]"
                      }`}
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-[10px] text-red-500">{fieldErrors.message}</p>
                    )}
                  </div>

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    disabled={sending}
                    className="flex w-full items-center justify-center gap-3 bg-[#25232A] px-7 py-4 text-[11px] font-semibold tracking-widest text-white transition hover:bg-[#8875B2]"
                  >
                    {sending ? "Sending..." : "SEND MESSAGE"}
                    {!sending && (
                      <Send size={15} />
                    )}
                  </button>
                  <p className="text-center text-[10px] text-[#AAA4AF]">
                    I'll get back to you as soon as possible.
                  </p>

                </form>
              </div>

            </div>
          </div>
        </div>

        <ContactModal
          isOpen={showModal}
          type={modalType}
          message={modalMessage}
          onClose={() => setShowModal(false)}
        />
      </section>
    )
}