import React, { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import { usePopover } from "../libs/PopoverContext";
import { Mail, Send, MessageSquareCode } from "lucide-react";
import MainLayout from "../layout/MainLayout";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const { showPopover } = usePopover();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      showPopover("Please fill out all fields before sending.", "danger");
      return;
    }

    showPopover(
      "Message transmitted successfully! I will respond shortly.",
      "success",
    );
    setFormData({ name: "", email: "", message: "" });
  };

    return (
      <MainLayout>
        <div className="space-y-6">
          <div className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                <Mail className="h-3 w-3" />
                Inquiries
              </span>
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight italic text-foreground sm:text-2xl">
              Initialize Contact.
            </h3>
            <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
              Let's collaborate on your next web application or brand identity
              project.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1.5">
                  Your Name
                </label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name..."
                  value={formData.name}
                  handleChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1.5">
                  Email Address
                </label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email..."
                  value={formData.email}
                  handleChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1.5">
                  Project Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Describe your project scope..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-input bg-card/60 backdrop-blur-md px-4 py-3 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <Button
                  value="Transmit Message"
                  variant="primary"
                  className="w-full sm:w-auto flex items-center justify-center gap-2"
                />
              </div>
            </form>
          </div>
        </div>
      </MainLayout>
    );
};

export default Contact;
