import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Send, Terminal, Code2, Database, Wrench, MapPin } from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

import { useSkills } from "@/hooks/use-skills";
import { useProjects } from "@/hooks/use-projects";
import { useExperience } from "@/hooks/use-experience";
import { useTestimonials } from "@/hooks/use-testimonials";
import { useContact } from "@/hooks/use-contact";
import { useHaptic } from "@/hooks/use-haptic";
import { api } from "@shared/routes";
import type { ContactMessage } from "@shared/types";

const MESSAGE_MAX = 1000;

export default function Home() {
  const { data: skills } = useSkills();
  const { data: projects } = useProjects();
  const { data: experience } = useExperience();
  const { data: testimonials } = useTestimonials();
  const contactMutation = useContact();
  const { trigger } = useHaptic();

  const form = useForm<ContactMessage>({
    resolver: zodResolver(api.contact.submit.input),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const messageValue = form.watch("message") ?? "";

  const onSubmit = (data: ContactMessage) => {
    trigger("medium");
    contactMutation.mutate(data, {
      onSuccess: () => {
        trigger("success");
        form.reset();
      },
      onError: () => trigger("error"),
    });
  };

  const onInvalid = () => {
    trigger("error");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      <a
        href="#main"
        className="skip-link sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">

      {/* Hero Section - AIM Digital Style */}
      <section aria-label="Introduction" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-br from-background via-primary/5 to-accent/5 dark:via-primary/10 dark:to-accent/10">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-[120px] opacity-60" />
        <div className="absolute bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-[120px] opacity-60" />

        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center rounded-full border border-primary/30 bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-2 text-sm font-semibold text-primary mb-6 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                Available for new work
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-tight mb-6">
                I Ship <span className="gradient-text">Production Apps</span> <br />
                Used by Millions
              </h1>
              <p className="text-xl text-muted-foreground mb-6 max-w-lg leading-relaxed font-medium">
                Senior mobile and full-stack developer. 11+ years shipping iOS, Android, and web for founders, banks, and product teams — Zand, DTEK, Telenor, Zain KSA.
              </p>
              <p className="text-lg font-bold text-foreground mb-8">
                If you need it built right, let's talk.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-2">
                <Button 
                  size="lg" 
                  className="rounded-full px-8 py-6 text-base font-semibold bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-xl shadow-primary/30"
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Get Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full px-8 py-6 text-base font-semibold border-2 border-primary/30 hover:bg-primary/10 hover:border-primary/50"
                  asChild
                >
                  <a href="#projects">
                    Explore My Work <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
              <div className="mt-10 flex gap-6 text-muted-foreground">
                <a href="https://github.com/hammad-tariq" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
                  <Github className="h-6 w-6" />
                </a>
                <a href="https://stackoverflow.com/users/4578513/hammad-tariq" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-label="Stack Overflow">
                    <path d="M18.986 21.865v-6.404h2.134V24H1.844v-8.539h2.134v6.404h15.008zM6.111 19.859H16.85v-2.137H6.111v2.137zm.259-4.852l10.48 2.189.451-2.07-10.48-2.187-.451 2.068zm1.359-5.278l9.705 4.53.903-1.95-9.705-4.53-.903 1.95zm2.715-4.785l8.217 6.855 1.359-1.62-8.217-6.853-1.359 1.618zM15.751 0l-1.746 1.294 6.405 8.604 1.746-1.294L15.751 0z"/>
                  </svg>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative md:-mt-20"
            >
              {/* Abstract Shape or Hero Image */}
              <div className="relative z-10 rounded-2xl overflow-hidden glass-card p-2 bg-transparent">
                {/* hero image portrait */}
                <div className="relative w-full aspect-square max-w-md mx-auto bg-transparent">
                  <img
                    src="/assets/images/profile.png"
                    alt="Hammad Tariq — Flutter and mobile app developer"
                    fetchPriority="high"
                    decoding="async"
                    width="512"
                    height="512"
                    className="rounded-xl w-full h-full object-cover shadow-2xl bg-transparent"
                    style={{ mixBlendMode: 'normal' }}
                    onError={(e) => {
                      // Fallback to JPG if PNG not found, then GitHub avatar
                      if ((e.target as HTMLImageElement).src.includes('.png')) {
                        (e.target as HTMLImageElement).src = "/assets/images/profile.png";
                      } else {
                        (e.target as HTMLImageElement).src = "https://avatars.githubusercontent.com/u/17141897?v=4";
                      }
                    }}
                  />
                </div>
              </div>
              
              {/* Floating Stats Cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 z-20 bg-card p-4 rounded-xl shadow-xl border border-border max-w-[160px]"
              >
                <div className="text-3xl font-bold text-primary">11+</div>
                <div className="text-sm text-muted-foreground font-medium">Years of Experience</div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-10 -right-6 z-20 bg-card p-4 rounded-xl shadow-xl border border-border max-w-[160px]"
              >
                <div className="text-3xl font-bold text-accent">40+</div>
                <div className="text-sm text-muted-foreground font-medium">Projects Completed</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section - AIM Digital Style with Upwork Achievements */}
      <section aria-label="Key statistics" className="py-16 border-y border-border/50 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 dark:from-primary/10 dark:via-accent/10 dark:to-primary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Upwork Success Score", value: "100%", icon: "🏆", badge: "Top-Rated Plus" },
              { label: "Hours Completed", value: "7000+", icon: "⏰", badge: "Top 3% Global Talent" },
              { label: "Client Satisfaction", value: "100%", icon: "⭐", badge: "100% JSS" },
              { label: "Apps Developed", value: "35+", icon: "🚀", badge: "30+ SaaS, 5+ AI" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-all card-hover"
              >
                <div className="text-3xl mb-3">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-bold font-display gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-semibold mb-2">
                  {stat.label}
                </div>
                {stat.badge && (
                  <div className="text-xs text-primary font-medium bg-primary/10 rounded-full px-3 py-1 inline-block">
                    {stat.badge}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" aria-label="About Hammad Tariq" className="py-24 bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="About Me" subtitle="WHO I AM" />
          
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 md:p-12 border border-border shadow-lg"
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
                  <span className="text-2xl">🏆</span>
                  <span className="font-bold text-primary">Top-Rated Plus</span>
                  <span className="text-muted-foreground">• Top 3% on Upwork</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6">
                  Production apps, end to end.
                </h3>
              </div>

              <div className="space-y-6 mb-8">
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg text-justify md:text-left max-w-4xl mx-auto">
                  I ship mobile and web apps for founders and product teams — one codebase or native, whichever fits the product. Backend, payments, auth, AI, deployment all in scope.
                </p>

                <p className="text-muted-foreground leading-relaxed text-base md:text-lg text-justify md:text-left max-w-4xl mx-auto">
                  Framework-agnostic by design. Flutter, React Native, Swift, Kotlin, Next.js, Node, Python — I pick the stack that fits the work, not the other way around. AI is in the kit too: shipping RAG, agents, and computer-vision features for clients, and running an AI-native workflow (Cursor, Claude Code) day to day. <span className="font-semibold text-foreground">Clean architecture, long-term maintenance in mind.</span>
                </p>

                <p className="text-center md:text-left">
                  <span className="text-lg font-bold text-foreground bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    I don't hand off code; I hand off shipped apps.
                  </span>
                </p>

                <p className="text-muted-foreground leading-relaxed text-base text-justify md:text-left max-w-4xl mx-auto pt-2">
                  Top-Rated Plus on Upwork. 7,000+ hours, 100% Job Success Score, 40+ shipped apps, 11+ years.
                </p>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-4">Why clients hire me:</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      {
                        title: "Daily working builds",
                        desc: "You test progress every day, not at a milestone reveal. Course-correct early, ship faster.",
                      },
                      {
                        title: "Ships on time",
                        desc: "11+ years and 40+ apps in production. AI-native workflow (Cursor, Claude Code) compresses the boring parts so estimates land where I say they'll land.",
                      },
                      {
                        title: "Security-first",
                        desc: "Comfortable with banking-grade auth, biometrics, and the compliance work that goes with them.",
                      },
                      {
                        title: "Founder-first thinking",
                        desc: "I solve the business problem, not just the ticket. Comes from building my own SaaS.",
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-5 border border-primary/10"
                      >
                        <h5 className="font-bold text-foreground mb-2">{item.title}</h5>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-4 border border-primary/20">
                  <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
                    <span className="font-semibold">35+ SaaS apps, 5+ AI apps shipped</span>
                    <span>•</span>
                    <span>B.S. Computer Science, 2015</span>
                    <span>•</span>
                    <span>40 hrs/week available</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="rounded-full px-8"
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Hire me
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full px-8"
                  asChild
                >
                  <a href="/resume.pdf" download="Hammad-Tariq-Resume.pdf">
                    Download CV <Download className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section - AIM Digital Style */}
      <section id="skills" aria-label="Skills and capabilities" className="section-padding bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="What I Build" subtitle="CAPABILITIES" />
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-lg">
            Four offerings. The stack underneath is whatever fits the product.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Mobile apps",
                icon: <Terminal className="w-8 h-8" />,
                description: "Cross-platform and native. iOS and Android, one codebase or per-platform, depending on what the product actually needs.",
                stack: ["Flutter", "React Native", "Swift", "Kotlin", "Dart"],
              },
              {
                title: "Web & backend",
                icon: <Database className="w-8 h-8" />,
                description: "Full-stack web apps, APIs, and the data layer behind them. Multi-tenant SaaS, real-time features, the boring-and-necessary parts.",
                stack: ["Next.js", "Supabase", "Firebase", "Node.js", "Python", "C#", "PostgreSQL", "REST", "GraphQL"],
              },
              {
                title: "AI features & agents",
                icon: <Wrench className="w-8 h-8" />,
                description: "Production AI, not demo AI. RAG pipelines, agentic workflows, voice agents, computer vision, on-device ML — shipped, not prototyped. I also ship with AI: Cursor and Claude Code are in the daily loop.",
                stack: ["OpenAI", "Anthropic", "Gemini", "RAG", "Agents", "Computer Vision", "On-device ML", "Cursor", "Claude Code"],
              },
              {
                title: "Payments, auth & release",
                icon: <Code2 className="w-8 h-8" />,
                description: "The operational layer most freelancers leave to someone else. Subscriptions, biometric auth, CI/CD, and the App Store / Play Store gauntlet.",
                stack: ["Stripe", "RevenueCat", "IAP", "OAuth", "Biometrics", "CI/CD", "Fastlane", "App Store", "Google Play"],
              },
            ].map((group, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card rounded-2xl p-8 border border-border/50 shadow-lg hover:shadow-2xl hover:border-primary/50 transition-all duration-300 card-hover group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary mb-5 group-hover:scale-110 transition-transform">
                  {group.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {group.title}
                </h3>
                <p className="text-muted-foreground mb-5 leading-relaxed">{group.description}</p>
                <div className="flex flex-wrap gap-2">
                  {group.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="px-3 py-1 text-xs font-medium bg-muted text-muted-foreground border border-border"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section - AIM Digital Style */}
      <section id="experience" aria-label="Work experience" className="section-padding bg-gradient-to-br from-muted/30 via-background to-muted/20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Where I've Built" subtitle="EXPERIENCE" />

          <div className="max-w-4xl mx-auto">
            {experience?.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 md:pl-0 mb-12 last:mb-0 group"
              >
                {/* Timeline Line (Desktop) */}
                <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-border group-last:bottom-auto group-last:h-full -translate-x-1/2" />
                
                <div className={`md:flex items-center justify-between ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                  {/* Date Badge */}
                  <div className="hidden md:block w-[50%] px-8 text-center md:text-left">
                     <span className={`inline-block py-1 px-3 rounded-full text-xs font-semibold bg-primary/10 text-primary ${index % 2 === 0 ? "mr-auto" : "ml-auto"}`}>
                       {job.duration}
                     </span>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-[5px] md:-translate-x-1/2 mt-1.5 md:mt-0 z-10" />

                  {/* Content Card */}
                  <div className="md:w-[50%] md:px-8">
                    <Card className="border-border/50 bg-card hover:border-primary/50 transition-colors">
                      <CardContent className="p-6">
                        <div className="md:hidden mb-4">
                           <span className="inline-block py-1 px-3 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                             {job.duration}
                           </span>
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{job.role}</h3>
                        <h4 className="text-primary font-medium mb-2">{job.company}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {job.description}
                        </p>
                        {job.location && (
                          <div className="mt-4 flex items-center text-xs text-muted-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2" />
                            {job.location}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - AIM Digital Style */}
      <section id="projects" aria-label="Featured projects" className="section-padding bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Featured Projects" subtitle="MY WORKS" />

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects?.map((project) => (
              <motion.div key={project.id} variants={itemVariants}>
                <Card className="h-full overflow-hidden border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group bg-card">
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                    {/* project workspace mockups */}
                    <img
                      src={project.imageUrl || `/assets/images/placeholder-project.jpg`}
                      alt={`${project.title} — screenshot`}
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="600"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        // Fallback to gradient placeholder if image not found
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent && !parent.querySelector('.placeholder-gradient')) {
                          const placeholder = document.createElement('div');
                          placeholder.className = 'placeholder-gradient w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20';
                          placeholder.innerHTML = `<div class="text-center p-4"><div class="text-4xl mb-2">📱</div><div class="text-sm font-semibold text-muted-foreground">${project.title}</div></div>`;
                          parent.appendChild(placeholder);
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => trigger("medium")}
                          className="inline-flex items-center px-4 py-2 rounded-full bg-white text-black font-medium text-sm hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          View Project <ArrowRight className="ml-2 w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                      {project.description}
                    </p>
                    {project.date && (
                      <span className="text-xs text-muted-foreground font-mono">
                        {project.date}
                      </span>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials - AIM Digital Style */}
      <section aria-label="Client testimonials" className="section-padding bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 dark:from-primary/10 dark:via-accent/10 dark:to-primary/10">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="What Clients Say" subtitle="TESTIMONIALS" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials?.map((testimonial, idx) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full p-8 border-none bg-card shadow-lg relative">
                  <div className="absolute top-6 right-8 text-6xl text-primary/10 font-serif leading-none">"</div>
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      <AvatarImage src={testimonial.avatarUrl || undefined} />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">
                        {testimonial.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                      <p className="text-xs text-muted-foreground">{testimonial.role} @ {testimonial.company}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic relative z-10">
                    {testimonial.content}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - AIM Digital Style */}
      <section id="contact" aria-label="Contact" className="section-padding bg-gradient-to-br from-background via-primary/5 to-accent/5 dark:via-primary/10 dark:to-accent/10 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <SectionHeading title="Got an app to ship?" subtitle="CONTACT" />
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Tell me what you're building. I'll tell you honestly if I can help and what it'll take.
          </p>
          
          <div className="max-w-4xl mx-auto bg-card rounded-3xl shadow-2xl border border-border overflow-hidden flex flex-col md:flex-row">
            
            {/* Contact Info Side */}
            <div className="md:w-2/5 bg-gradient-to-br from-primary to-accent p-10 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-bold font-display mb-3">Free 30-min call</h3>
                <p className="text-white/90 text-base mb-8 leading-relaxed">
                  No pitch. Tell me what you're building, I'll tell you honestly if I can help and what it'll take. NDA on request.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-xs font-medium uppercase opacity-70 mb-1">Address</div>
                      <span>Islamabad, Pakistan</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Github className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-xs font-medium uppercase opacity-70 mb-1">GitHub</div>
                      <a href="https://github.com/hammad-tariq" target="_blank" rel="noreferrer" className="hover:underline">View Profile</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-label="Stack Overflow">
                      <path d="M18.986 21.865v-6.404h2.134V24H1.844v-8.539h2.134v6.404h15.008zM6.111 19.859H16.85v-2.137H6.111v2.137zm.259-4.852l10.48 2.189.451-2.07-10.48-2.187-.451 2.068zm1.359-5.278l9.705 4.53.903-1.95-9.705-4.53-.903 1.95zm2.715-4.785l8.217 6.855 1.359-1.62-8.217-6.853-1.359 1.618zM15.751 0l-1.746 1.294 6.405 8.604 1.746-1.294L15.751 0z"/>
                    </svg>
                    <div>
                      <div className="text-xs font-medium uppercase opacity-70 mb-1">Stack Overflow</div>
                      <a href="https://stackoverflow.com/users/4578513/hammad-tariq" target="_blank" rel="noreferrer" className="hover:underline">View Profile</a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-12">
                <div className="text-8xl font-display font-bold opacity-20 leading-none -ml-4 -mb-10">
                  HIRE
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="md:w-3/5 p-10 bg-card">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} className="flex flex-col h-full space-y-6" noValidate>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Name <span className="text-destructive" aria-hidden="true">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your Name"
                              autoComplete="name"
                              required
                              aria-required="true"
                              className="bg-background transition-all focus-visible:ring-2 focus-visible:ring-primary"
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
                          <FormLabel>
                            Email <span className="text-destructive" aria-hidden="true">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="john@example.com"
                              autoComplete="email"
                              required
                              aria-required="true"
                              className="bg-background transition-all focus-visible:ring-2 focus-visible:ring-primary"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>


                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem className="flex flex-1 flex-col">
                        <div className="flex items-center justify-between">
                          <FormLabel>
                            Message <span className="text-destructive" aria-hidden="true">*</span>
                          </FormLabel>
                          <span
                            className={`text-xs tabular-nums ${
                              messageValue.length > MESSAGE_MAX
                                ? "text-destructive"
                                : "text-muted-foreground"
                            }`}
                            aria-live="polite"
                          >
                            {messageValue.length}/{MESSAGE_MAX}
                          </span>
                        </div>
                        <FormControl>
                          <Textarea
                            placeholder="Tell me about your project..."
                            required
                            aria-required="true"
                            maxLength={MESSAGE_MAX}
                            className="flex-1 min-h-[220px] md:min-h-[260px] bg-background resize-none transition-all focus-visible:ring-2 focus-visible:ring-primary"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    haptic={false}
                    className="mt-auto w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white py-6 text-lg font-semibold rounded-full shadow-xl shadow-primary/30"
                    disabled={contactMutation.isPending}
                  >
                    {contactMutation.isPending ? "Sending..." : (
                      <>Send Message <Send className="ml-2 w-5 h-5" /></>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
