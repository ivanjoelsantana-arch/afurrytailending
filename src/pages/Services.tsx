import { motion } from "framer-motion";
import { Scissors, Bath, PawPrint, Clock, Phone, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger } from
"@/components/ui/accordion";
import groomImg from "@/assets/services-groom-new.png";
import bathImg from "@/assets/services-bath-new.png";
import GroomingShowcase from "@/components/GroomingShowcase";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6 }
  })
};

const aLaCarteItems = [
{ service: "Nail Trim", daycare: "$16.80", walkIn: "$20.00" },
{ service: "Pawdicure", daycare: "$36.80", walkIn: "$40.00" }];


const Services = () =>
<main className="overflow-hidden">
    <Navbar />

    {/* Header */}
    <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-warm-gradient py-[68px]">
      <div className="container mx-auto px-4 text-center">
        <motion.p
        className="text-primary font-bold text-sm tracking-widest uppercase mb-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>
        
          What We Offer
        </motion.p>
        <motion.h1
        className="font-display text-4xl md:text-6xl text-foreground mb-5"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}>
        
          Our Services
        </motion.h1>
        <motion.p
        className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}>
        
          Professional care, tailored to your pet's needs.
        </motion.p>
      </div>
    </section>

    {/* Main Services */}
    <section className="py-0 md:py-[15px]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Full Groom */}
          <motion.div
          className="bg-card rounded-2xl overflow-hidden shadow-card group"
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}>
          
            <div className="overflow-hidden">
              <img
              src={groomImg}
              alt="Full groom service"
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700" />
            
            </div>
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Scissors className="w-5 h-5 text-primary" />
                </div>
                <h2 className="font-display text-2xl md:text-3xl text-foreground">
                  Full Groom
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We believe grooming is an essential part of your dog’s health.
                Your pet will receive a revitalizing treatment using
                high-performance, natural shampoos and conditioners curated for
                their skin’s unique needs. Our process includes a thorough ear
                and nail refinement, professional hand drying, and a full-body
                brush-out to revitalize their coat. The experience concludes
                with a master-level haircut of your choosing, ensuring your pup
                looks—and feels—their absolute best.
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Duration varies by breed &amp; coat</span>
              </div>
            </div>
          </motion.div>

          {/* Bath & Tidy */}
          <motion.div
          className="bg-card rounded-2xl overflow-hidden shadow-card group"
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}>
          
            <div className="overflow-hidden">
              <img
              src={bathImg}
              alt="Bath and tidy service"
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700" />
            
            </div>
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Bath className="w-5 h-5 text-accent" />
                </div>
                <h2 className="font-display text-2xl md:text-3xl text-foreground">
                  Bath &amp; Tidy
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                When your pup just needs a little extra love and grooming
                maintenance, our 'Bath &amp; Tidy' is the ideal choice. We
                pamper them with a gentle, deep-cleaning bath using our premium
                natural shampoos, finished with a professional brush-out to
                revitalize their coat. We round out the experience with a neat,
                precise trim of the face, feet, and bum to ensure they stay
                tidy, soft, and fresh from nose to tail.
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Duration varies by breed &amp; coat</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Grooming Showcase */}
    <GroomingShowcase />

    {/* À La Carte */}
    <section className="md:py-14 bg-warm-gradient py-10">
      <div className="container mx-auto px-4">
        <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}>
        
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Add-Ons
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
            À La Carte Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Quick services available as daycare add-ons or walk-in appointments.
          </p>
        </motion.div>

        {/* Professional Nail Care */}
        <motion.div
        className="max-w-2xl mx-auto bg-card rounded-2xl shadow-card p-8 md:p-10 mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}>
        
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <PawPrint className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-display text-xl md:text-2xl text-foreground">
              Professional Nail Care
            </h3>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Need a quick spruce-up? We welcome walk-in nail trims and 'pawdicures' every Tuesday between <strong className="text-foreground">9:00 AM and 5:00 PM</strong>. &gt;
            <br />
            Prefer a different time? We are happy to accommodate! Please contact us to schedule a dedicated appointment for your pup on any other day of the week.
          </p>
        </motion.div>

        <motion.div
        className="max-w-2xl mx-auto bg-card rounded-2xl shadow-card overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}>
        
          {/* Table header */}
          <div className="grid grid-cols-3 bg-primary/5 px-6 md:px-8 py-4 text-sm font-bold tracking-wide">
            <span className="text-foreground">Service</span>
            <span className="text-foreground text-center">Daycare</span>
            <span className="text-foreground text-center">Walk-In</span>
          </div>

          {aLaCarteItems.map((item, i) =>
        <div
          key={item.service}
          className={`grid grid-cols-3 px-6 md:px-8 py-5 items-center ${
          i < aLaCarteItems.length - 1 ? "border-b border-border" : ""}`
          }>
          
              <div className="flex items-center gap-3">
                <PawPrint className="w-4 h-4 text-primary/60 shrink-0" />
                <span className="font-body font-bold text-foreground text-sm md:text-base">
                  {item.service}
                </span>
              </div>
              <span className="text-center text-muted-foreground font-body text-sm md:text-base">
                {item.daycare}
              </span>
              <span className="text-center text-muted-foreground font-body text-sm md:text-base">
                {item.walkIn}
              </span>
            </div>
        )}

          {/* Brush out */}
          <div className="border-t border-border grid grid-cols-3 px-6 md:px-8 py-5 items-center">
            <div className="flex items-center gap-3">
              <PawPrint className="w-4 h-4 text-primary/60 shrink-0" />
              <span className="font-body font-bold text-foreground text-sm md:text-base">
                Brush Out
              </span>
            </div>
            <span className="col-span-2 text-center text-muted-foreground font-body text-sm md:text-base">
              $1.00 / min <span className="text-muted-foreground/60">(15 min minimum)</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Policy Accordion */}
    <section className="py-[42px] md:py-[50px]">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}>
        
          <Accordion type="single" collapsible>
            <AccordionItem value="policy" className="border rounded-2xl px-6 md:px-8 border-border">
              <AccordionTrigger className="hover:no-underline py-5">
                <span className="font-display text-lg md:text-xl text-foreground">
                  Cancellation &amp; Appointment Policy
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 text-muted-foreground text-sm leading-relaxed pb-2">
                  <p className="font-normal">
                    We kindly ask for <strong className="text-foreground">at least 24 hours' notice</strong> for any
                    cancellations or rescheduling. Late cancellations or no-shows
                    may be subject to a fee.
                  </p>
                  <p>
                    If we do not receive notice or insufficient notice, you will be charged 50% of your original appointment to cover our time before another appointment can be made.
                  

                </p>
                  <p>
                    If there are two no shows/insufficient cancellations, the missed appointment needs to be paid in full before another can be made. We will also ask to have a credit card kept on file.  
 

 

 
 








 


  
 





                  
                
                
                
                </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>
      </div>
    </section>

    {/* Sticky CTA */}
    <section className="py-10 md:py-14 bg-primary relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary-foreground/5" />
      <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-primary-foreground/5" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        
          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-4">
            Ready to Book?
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Give us a call or visit our client portal to schedule your pup's
            next appointment.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:2043049229" className="inline-flex items-center gap-2 px-10 py-4 rounded-lg bg-primary-foreground text-primary font-bold text-lg tracking-wide hover:bg-primary-foreground/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5">
            
              <Phone className="w-5 h-5" />
              204-304-9229
            </a>
            <a href="https://afurrytailending.portal.gingrapp.com/public/login" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-10 py-4 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary-foreground/10 transition-all">
            
              Client Portal
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>

    <Footer />
  </main>;export default Services;