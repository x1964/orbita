"use client";

import { useState, useEffect, useCallback } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Moon, Sun, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";

const waitlistSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
});

type WaitlistResult = { id: number; name: string; email: string; createdAt: string; position: number };

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [success, setSuccess] = useState<{ position: number } | null>(null);
  const [count, setCount] = useState<number | null>(null);
  const [isPending, setIsPending] = useState(false);
  const { toast } = useToast();

  useEffect(() => { setMounted(true); }, []);

  const fetchCount = useCallback(async () => {
    try {
      const res = await fetch("/api/waitlist/count");
      if (res.ok) {
        const data = await res.json();
        setCount(data.count);
      }
    } catch {}
  }, []);

  useEffect(() => { fetchCount(); }, [fetchCount]);

  const form = useForm<z.infer<typeof waitlistSchema>>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: { name: "", email: "" },
  });

  const onSubmit = async (values: z.infer<typeof waitlistSchema>) => {
    setIsPending(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (res.status === 201) {
        const result = data as WaitlistResult;
        setSuccess({ position: result.position });
        fetchCount();
        toast({ title: "Welcome to Orbita", description: "You are on the waitlist." });
      } else if (res.status === 409) {
        toast({ variant: "destructive", title: "Already registered", description: "This email is already on the waitlist." });
      } else {
        toast({ variant: "destructive", title: "Error", description: data.error ?? "Something went wrong." });
      }
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Something went wrong. Please try again." });
    } finally {
      setIsPending(false);
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-hidden">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-accent" />
          <span className="font-bold tracking-tight">Orbita</span>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {mounted && theme === "dark"
              ? <Sun className="w-5 h-5" />
              : <Moon className="w-5 h-5" />}
          </Button>
          <Button
            onClick={() => scrollTo("waitlist")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
          >
            Join Waitlist
          </Button>
        </div>
      </header>

      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-6 text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              {count ? `${count.toLocaleString()} already joined` : "Join the waitlist"}
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-6">
              Social media was built to capture your attention.
              <br />
              <span className="text-muted-foreground">Orbita is built to give it back.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              A healthier social network without algorithms, addiction, or manipulation. Take control of your digital life.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="w-full sm:w-auto text-base h-14 px-8 bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => scrollTo("waitlist")}
              >
                Get Early Access
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-base h-14 px-8"
                onClick={() => scrollTo("problem")}
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </section>

        {/* Problem */}
        <section id="problem" className="py-24 px-6 bg-muted/30">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-16">The old web is broken.</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  { title: "Addictive Algorithms", desc: "Feeds optimized for rage and outrage to keep you scrolling forever." },
                  { title: "Infinite Scrolling", desc: "No stopping cues. A slot machine in your pocket designed to steal hours." },
                  { title: "Mental Pressure", desc: "Public metrics, like counts, and follower graphs that turn life into a competition." },
                  { title: "Engagement Obsession", desc: "Content created for the algorithm, not for human connection." },
                ].map((item, i) => (
                  <div key={i} className="p-8 rounded-2xl bg-card border border-border">
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Solution */}
        <section className="py-24 px-6 border-t border-border">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="mb-16">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Designed for intentionality.</h2>
                <p className="text-xl text-muted-foreground max-w-2xl">
                  We rebuilt the social network from first principles, placing human connection and control at the center.
                </p>
              </div>
              <div className="space-y-6">
                {[
                  { num: "01", title: "Chronological Feed", desc: "See what you missed, in order. When you're caught up, you're done." },
                  { num: "02", title: "No Algorithms", desc: "No invisible hand deciding what you see. You control your network." },
                  { num: "03", title: "Intent-Based Experience", desc: "Open the app, do what you need, and leave. No dark patterns." },
                  { num: "04", title: "Focus Mode", desc: "Mute the noise. Connect deeply with the people that matter." },
                  { num: "05", title: "Small Communities", desc: "Intimate, high-trust spaces instead of a global screaming match." },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-8 p-6 md:p-8 rounded-2xl hover:bg-muted transition-colors"
                  >
                    <span className="text-3xl font-mono text-accent font-bold">{item.num}</span>
                    <div>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">{item.title}</h3>
                      <p className="text-muted-foreground text-lg">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-24 px-6 bg-accent text-accent-foreground">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Join the movement.</h2>
              <p className="text-xl md:text-2xl font-medium opacity-90 mb-10">
                {count
                  ? `${count.toLocaleString()} people are already waiting for a better social network.`
                  : "Be among the first to experience Orbita."}
              </p>
              <Button
                size="lg"
                className="h-14 px-8 bg-foreground text-background hover:bg-foreground/90 text-lg font-bold"
                onClick={() => scrollTo("waitlist")}
              >
                Claim Your Spot <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-12 text-center">Questions & Answers</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left text-lg font-bold">
                  How is Orbita different from existing networks?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Orbita is built without addictive algorithms. We use a chronological feed and intentional friction to
                  ensure you spend less time scrolling and more time connecting. We don't sell your attention.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left text-lg font-bold">When will Orbita launch?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  We are currently rolling out to early testers on our waitlist. We plan a broader public beta later this
                  year. Join the waitlist to secure your place in line.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left text-lg font-bold">Is Orbita free to use?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  The core experience will always be free. We plan to introduce a premium subscription with advanced
                  features for power users, rather than relying on an ad-driven, attention-extractive model.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left text-lg font-bold">Why no algorithms?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Algorithms optimize for engagement, which often means promoting polarizing or addictive content. By
                  removing the algorithm, we put you back in charge of your attention. You see exactly what you choose
                  to see.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Waitlist Form */}
        <section id="waitlist" className="py-24 px-6 bg-muted/30 border-t border-border">
          <div className="max-w-xl mx-auto">
            <div className="p-8 md:p-12 rounded-3xl bg-card border border-border shadow-xl">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-accent" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">You're on the list!</h3>
                  <p className="text-xl text-muted-foreground mb-2">Thank you for joining Orbita.</p>
                  <p className="text-2xl font-mono text-accent font-bold mt-6">
                    You are #{success.position.toLocaleString()}
                  </p>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-3xl font-bold mb-2">Secure your spot</h2>
                  <p className="text-muted-foreground mb-8">Enter your details below to join the waitlist.</p>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                placeholder="Your Name"
                                className="h-14 text-lg px-4 bg-background"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="Email Address"
                                className="h-14 text-lg px-4 bg-background"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="submit"
                        className="w-full h-14 text-lg font-bold bg-foreground text-background hover:bg-foreground/90"
                        disabled={isPending}
                      >
                        {isPending ? "Joining..." : "Join Waitlist"}
                      </Button>
                    </form>
                  </Form>
                  <p className="text-xs text-center text-muted-foreground mt-6">
                    We'll never share your email. Unsubscribe at any time.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border bg-background">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-accent" />
            <span className="font-bold">Orbita</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Orbita Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
