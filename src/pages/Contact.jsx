import React, { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import { usePopover } from "../libs/PopoverContext";
import {
  Mail,
  Send,
  MessageSquareCode,
  Terminal,
  Globe,
  Shield,
  Sparkles,
  MapPin,
  Clock,
} from "lucide-react";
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
      <div className="w-full space-y-10 pb-12">
        {/* ==================================================
            PAGE HEADER HERO SECTION
        ================================================== */}
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/40 backdrop-blur-2xl p-6 sm:p-10 shadow-2xl">
          {/* Cybernetic ambient glow effects */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 h-64 w-64 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-12 -ml-12 h-64 w-64 rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary shadow-[0_0_25px_-5px_var(--color-primary)]">
                <Mail className="h-8 w-8 sm:h-10 sm:w-10 animate-pulse" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_15px_-3px_var(--color-primary)]">
                    <Sparkles className="h-3 w-3" />
                    Comms Gateway // v2.6
                  </span>
                </div>
                <h1 className="text-2xl font-black uppercase tracking-tight italic sm:text-4xl text-foreground">
                  Initialize{" "}
                  <span className="text-primary drop-shadow-[0_0_15px_var(--color-primary)]">
                    Contact
                  </span>
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm uppercase font-mono tracking-widest text-muted-foreground">
                  Let's collaborate on your next web application or brand
                  identity project.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto rounded-2xl border border-border bg-card/60 backdrop-blur-xl px-4 py-3 shadow-lg font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)] animate-ping" />
              Relay: Secure
            </div>
          </div>
        </div>

        {/* ==================================================
            MAIN GRID: INFO CARDS & FORM CONTAINER
        ================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Direct Comms & Status Info */}
          <div className="space-y-4 lg:col-span-1">
            <div className="rounded-3xl border border-border/80 bg-card/50 backdrop-blur-xl p-6 shadow-xl space-y-6">
              <div className="flex items-center gap-2.5 pb-4 border-b border-border/40 text-primary">
                <Terminal className="h-5 w-5" />
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-foreground font-mono">
                  Transmission Protocols
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary shadow-[0_0_10px_-2px_var(--color-primary)]">
                    <Globe className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
                      Direct Node
                    </span>
                    <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                      oyenuga.joshua@system
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary shadow-[0_0_10px_-2px_var(--color-primary)]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
                      Response Window
                    </span>
                    <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                      &lt; 24 Standard Hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary shadow-[0_0_10px_-2px_var(--color-primary)]">
                    <Shield className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
                      Clearance Level
                    </span>
                    <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Full-Stack / Branding
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/40">
                <p className="text-[11px] font-medium text-muted-foreground leading-relaxed">
                  Available for custom web app architectures, full-stack
                  Laravel/React scaling, and comprehensive brand identity
                  development.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Transmission Form */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-border/80 bg-card/50 backdrop-blur-xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquareCode className="h-4 w-4 text-primary" />
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-foreground font-mono">
                  Project Inquiry Console
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground">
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

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address..."
                    value={formData.email}
                    handleChange={handleChange}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    Project Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Describe your project scope, technical stack requirements, or brand specifications..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-input bg-card/60 backdrop-blur-md px-4 py-3 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <Button
                    value="Transmit Message"
                    variant="primary"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 shadow-[0_0_20px_-5px_var(--color-primary)] hover:shadow-[0_0_30px_var(--color-primary)]"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Contact;
