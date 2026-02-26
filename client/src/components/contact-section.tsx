import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "./theme-provider";
import { contactFormSchema, type ContactFormData } from "@shared/schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { SiInstagram, SiYoutube, SiApplemusic } from "react-icons/si";
import { Mail, Send, CheckCircle } from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/bigvader333/",
    icon: SiInstagram,
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@BigVader333",
    icon: SiYoutube,
  },
  {
    name: "Apple Music",
    url: "https://music.apple.com/us/artist/bigvader/1784972640",
    icon: SiApplemusic,
  },
];

export default function ContactSection() {
  const { theme } = useTheme();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      setSubmitted(true);
      toast({
        title: "Message sent",
        description: "We'll get back to you soon.",
      });
    } catch {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4" data-testid="section-contact">
      <div className={`absolute inset-0 ${
        theme === "dark"
          ? "bg-gradient-to-b from-transparent via-[#0d0020]/40 to-[#0a0015]/60"
          : "bg-gradient-to-b from-transparent via-accent/20 to-accent/30"
      }`} />

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-foreground"
            data-testid="text-section-title-contact"
          >
            Contact
          </h2>
          <div className={`mt-3 h-0.5 w-16 mx-auto ${
            theme === "dark" ? "bg-primary/60" : "bg-primary/40"
          }`} />
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            For booking inquiries and business
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-3"
          >
            <div className={`p-6 sm:p-8 rounded-md border ${
              theme === "dark"
                ? "bg-card/60 border-border/30"
                : "bg-card border-border/40"
            }`}>
              {submitted ? (
                <div className="text-center py-10" data-testid="text-form-success">
                  <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Message Received</h3>
                  <p className="text-muted-foreground">
                    Thanks for reaching out. We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        {...form.register("name")}
                        data-testid="input-name"
                      />
                      {form.formState.errors.name && (
                        <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        {...form.register("email")}
                        data-testid="input-email"
                      />
                      {form.formState.errors.email && (
                        <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="What's this about?"
                      {...form.register("subject")}
                      data-testid="input-subject"
                    />
                    {form.formState.errors.subject && (
                      <p className="text-xs text-destructive">{form.formState.errors.subject.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more..."
                      rows={5}
                      className="resize-none"
                      {...form.register("message")}
                      data-testid="input-message"
                    />
                    {form.formState.errors.message && (
                      <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={sending}
                    className="w-full sm:w-auto"
                    data-testid="button-send-message"
                  >
                    {sending ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2 space-y-6"
          >
            <div className={`p-6 rounded-md border ${
              theme === "dark"
                ? "bg-card/60 border-border/30"
                : "bg-card border-border/40"
            }`}>
              <h3 className="font-display text-sm font-bold tracking-wider text-foreground mb-4">
                CONNECT
              </h3>
              <div className="space-y-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-3 rounded-md transition-all duration-200 hover-elevate ${
                      theme === "dark"
                        ? "bg-secondary/40"
                        : "bg-secondary/60"
                    }`}
                    data-testid={`link-social-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <link.icon className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">{link.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className={`p-6 rounded-md border ${
              theme === "dark"
                ? "bg-card/60 border-border/30"
                : "bg-card border-border/40"
            }`}>
              <h3 className="font-display text-sm font-bold tracking-wider text-foreground mb-3">
                BUSINESS
              </h3>
              <a
                href="mailto:booking@bigvader.com"
                className="flex items-center gap-3 text-sm text-muted-foreground"
                data-testid="link-email-booking"
              >
                <Mail className="w-4 h-4 text-primary" />
                booking@bigvader.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}