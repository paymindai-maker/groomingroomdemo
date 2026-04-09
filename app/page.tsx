"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Star,
  ShieldCheck,
  Scissors,
  Armchair,
  Clock,
  ArrowRight,
  Globe,
  Camera,
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center h-20">
          <div className="text-2xl font-bold tracking-tight text-on-surface">
            The Grooming Room
          </div>
          <div className="hidden md:flex items-center gap-10">
            <Link
              className="text-on-surface text-[0.75rem] font-medium tracking-widest uppercase hover:text-primary transition-colors duration-300"
              href="#services"
            >
              Services
            </Link>
            <Link
              className="text-on-surface text-[0.75rem] font-medium tracking-widest uppercase hover:text-primary transition-colors duration-300"
              href="#reviews"
            >
              Reviews
            </Link>
            <Link
              className="text-on-surface text-[0.75rem] font-medium tracking-widest uppercase hover:text-primary transition-colors duration-300"
              href="#gallery"
            >
              Gallery
            </Link>
            <Link
              className="text-on-surface text-[0.75rem] font-medium tracking-widest uppercase hover:text-primary transition-colors duration-300"
              href="#location"
            >
              Location
            </Link>
            <Link
              className="text-on-surface text-[0.75rem] font-medium tracking-widest uppercase hover:text-primary transition-colors duration-300"
              href="#journal"
            >
              Journal
            </Link>
          </div>
          <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-semibold hover:bg-primary-container transition-all duration-300 transform hover:-translate-y-0.5">
            Book Now
          </button>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center justify-center text-center px-4 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              alt="Hero Barbershop Interior"
              className="w-full h-full object-cover opacity-20 filter grayscale"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAseaRm2MPrbB6CR87ZMauthJ6vPI_BD2__lgANKAcmPQ55pSFVUZAHw1xKjvsqIHjd7rgkx-CUWoq3G15lQS3Ooet0_ufNky_y80MIo6J8BUGWfqIKJJ7KmYll1mDFPB7GcnXr81HaG4b-BHKGihluNXBGZ_0V1GvZDqFVExVsbCCTWeHrlczdofVm_51E5rxL_qH0Q7AHkx--UVj6qxNqFWfvLmcC9wXSmYbSrjDtcVhQM_1qSt2QIV_JOM_PWrMy6YfLAS0_0m-o"
              fill
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-block text-primary font-medium tracking-[0.2em] uppercase text-sm mb-6"
            >
              Established in Kellyville
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] text-on-background mb-8"
            >
              Elevated Barbering <br />
              <span className="text-primary italic font-medium">Reimagined.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-on-surface-variant max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              A refined grooming sanctuary where heritage techniques meet modern
              precision. We don&apos;t just cut hair; we curate style for the
              Kellyville gentleman.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <button className="bg-primary text-on-primary px-10 py-5 rounded-full text-lg font-bold hover:shadow-xl transition-all">
                Secure an Appointment
              </button>
              <button className="text-on-surface border-b-2 border-primary/30 pb-1 font-semibold hover:border-primary transition-all">
                Explore our Services
              </button>
            </motion.div>
          </div>
        </section>

        {/* Review Strip */}
        <section className="py-12 bg-surface-container-low border-y border-outline-variant/10">
          <div className="max-w-7xl mx-auto px-8 flex flex-wrap justify-around items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2">
              <Star className="text-primary fill-current" size={24} />
              <span className="font-bold">4.9/5 RATING</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-primary fill-current" size={24} />
              <span className="font-bold">5000+ CLIENTS</span>
            </div>
            <div className="flex items-center gap-2 text-xl font-headline font-black tracking-widest italic">
              KELLYVILLE&apos;S FINEST
            </div>
            <div className="flex items-center gap-2">
              <Star className="text-primary fill-current" size={24} />
              <span className="font-bold">GOOGLE CERTIFIED</span>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-32 bg-background relative overflow-hidden" id="services">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div className="max-w-2xl">
                <span className="text-primary font-bold uppercase tracking-widest text-xs">
                  The Menu
                </span>
                <h2 className="text-5xl font-extrabold mt-4">Crafted Services</h2>
              </div>
              <p className="text-on-surface-variant max-w-md">
                Every service includes a complimentary beverage and a personalized
                consultation to ensure your look is tailored perfectly.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Service 1 */}
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group relative"
              >
                <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container-high relative mb-6">
                  <Image
                    alt="Haircut Service"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4qE7SOOXHqzcAPD7k6c14R7fNmrsANgssjMN6-aDydB4iN6qel2-oddJIxs4xMamzLAlQKVeVtDzg0shgIBVjnZo0rgTWxREqGbyZFnq62Rn7H2wnay-2LR4k2XgxAAtXtp_jx7MVoGVbKuo-3Sv31leWwqGTJnAlt-n3g4YWG_uoiuJwS6PeKls4hCi43hltIYaZ3P2EKt80LnkKJVcC7hVfASF_bITxWFWywiPlelnaSehKHIlVzlxA0UKTn3zw38QRbUeBZajH"
                    fill
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">The Signature Cut</h3>
                    <p className="text-on-surface-variant text-sm">
                      Full consultation, precision cut, wash, and style.
                    </p>
                  </div>
                  <span className="text-primary font-bold text-xl">$55</span>
                </div>
              </motion.div>

              {/* Service 2 */}
              <motion.div
                whileInView={{ opacity: 1, y: 48 }}
                initial={{ opacity: 0, y: 98 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="group relative md:translate-y-12"
              >
                <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container-high relative mb-6">
                  <Image
                    alt="Beard Sculpting"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBc8nryZ_TVZ3KRSJVOqWRXKFTjW8Lp_2Vx4lM8drpLY0QFY1kS8XCUThRmJUCZBvqahXvb85-g4qX2DoJgLMQ93byakOMGzsFOpx7TGroh2GM80BNtcTJ27QbhNkiWQDomf641eATqwy3Qf_2SsPmhKsLv0u8qF-Cb4zoUuyeGfsjPLwqBkR7wE7a_BEbmJP1AFupQKnxO5ZWe9l-mZY8tOT-C2Gl_kR4DaVZUsS8CP5saEndiS5LY0XJO_uZiR4ITZqXp7ICRWUFt"
                    fill
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Beard Sculpting</h3>
                    <p className="text-on-surface-variant text-sm">
                      Hot towel treatment, lining, and conditioning oil.
                    </p>
                  </div>
                  <span className="text-primary font-bold text-xl">$40</span>
                </div>
              </motion.div>

              {/* Service 3 */}
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="group relative"
              >
                <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container-high relative mb-6">
                  <Image
                    alt="The Full Works"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuACtr3Bt_-CBNs3AHCxUsc953EA7EdzTB2Uz-FSOpw6ZDT54UCPBM5UJdMGdDMHrVfqoTnkamk3SCwBEWxxLkSuGX7oajy2X21RVVczVTbPoOjrowgZw2X082zXida5DgQ2Hdf7nEYvHK_SpOof2GgubxxFR3KGNs6SSbRGLZn9CvTNE5gGRzv0JbC9TsyN_LTEncqhK_zxsqyuhsOUqWz98ILCu7XBJdiiHOTrOMV1IBoIpcWTB6hQfzmtQs2xD24AbFv1lHyvnM5I"
                    fill
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">The Ritual</h3>
                    <p className="text-on-surface-variant text-sm">
                      Signature cut combined with beard sculpt &amp; facial.
                    </p>
                  </div>
                  <span className="text-primary font-bold text-xl">$90</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What to Expect (Zigzag) */}
        <section className="py-32 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-24">
              <span className="text-primary font-bold uppercase tracking-widest text-xs">
                The Experience
              </span>
              <h2 className="text-5xl font-extrabold mt-4">What To Expect</h2>
            </div>
            <div className="space-y-40">
              {/* Step 1 */}
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex flex-col md:flex-row items-center gap-16 md:gap-32"
              >
                <div className="w-full md:w-1/2 relative">
                  <div className="absolute -top-10 -left-10 text-[10rem] font-black text-on-surface/5 leading-none">
                    01
                  </div>
                  <h3 className="text-4xl font-bold mb-6">The Welcome</h3>
                  <p className="text-lg text-on-surface-variant leading-relaxed">
                    Arrive early and settle in. Help yourself to a freshly brewed
                    coffee or a cold craft beer from our curated selection. Our
                    lounge is designed for the modern man to decompress before the
                    transformation begins.
                  </p>
                </div>
                <div className="w-full md:w-1/2">
                  <div className="rounded-xl overflow-hidden aspect-video shadow-2xl relative">
                    <Image
                      alt="Lounge area"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ1ubN6NN8yX1T4Uu6i_bRdey-UL3S1eIOrF1LWDlnScbg5OgS0FsTzlelrtkIkUN2_6TYT5go5aUp7uQfbTMWSH0N1dQxq2BgA8hiInI_Ik0nBd5Qht3SS084dOLVwrRx_hmxvd65V3ckwCivsPW2BmwFgA9mJ6Q-5WL0AhqiPM_IO1I43LsqrtYY2sj3uiR6rI0GyHxhHpqfpLaPbbENAwhub92Kdkf65S5YFONVB5IV3kOIEgulkRJGB2Ne9D5gdvmmPSimtE6d"
                      fill
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Step 2 */}
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex flex-col md:flex-row-reverse items-center gap-16 md:gap-32"
              >
                <div className="w-full md:w-1/2 relative">
                  <div className="absolute -top-10 -right-10 text-[10rem] font-black text-on-surface/5 leading-none">
                    02
                  </div>
                  <h3 className="text-4xl font-bold mb-6">The Consultation</h3>
                  <p className="text-lg text-on-surface-variant leading-relaxed">
                    We don&apos;t guess. Every session starts with a thorough
                    dialogue about your hair type, growth patterns, and lifestyle.
                    We align on a vision before a single clipper is touched.
                  </p>
                </div>
                <div className="w-full md:w-1/2">
                  <div className="rounded-xl overflow-hidden aspect-video shadow-2xl rotate-2 relative">
                    <Image
                      alt="Consultation"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDJNm09sOVEX_5Shx7mnqDIDhtIiJL9HWsI9xTlW0E4Oa0HvuOlL_apAJh_eUnrkC2kE_28zLCivGUaseyjcBDjme0Mx0gBbtWFHXrCnG7gs634yjvhP9ofmL7BfSzHYIOIy27a1JUZ6LcXm1G77SxtFRngswBwX1pW6_h_RaqK0sJkrRYjUFNcM36IRCsRPfmggHsgnsr8fIzk6L9m2MEGMqD0UpNNW3n8XzkNFvedmwtu2gw_eC3xyTespTcNIXzrufx_wyQY6vn"
                      fill
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Us (Bento Style) */}
        <section className="py-32 px-8 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[600px]">
              <motion.div
                whileInView={{ opacity: 1, scale: 1 }}
                initial={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="md:col-span-2 md:row-span-2 bg-primary p-12 rounded-lg flex flex-col justify-end text-on-primary"
              >
                <Scissors className="text-5xl mb-6 w-12 h-12" />
                <h3 className="text-4xl font-bold mb-4 leading-tight">
                  Masters of the Craft
                </h3>
                <p className="text-lg opacity-80">
                  Our team consists of senior barbers with over 40 combined years
                  of experience in classical and contemporary barbering.
                </p>
              </motion.div>
              <motion.div
                whileInView={{ opacity: 1, scale: 1 }}
                initial={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="md:col-span-1 bg-surface-container p-8 rounded-lg"
              >
                <Armchair className="text-primary text-3xl mb-4 w-8 h-8" />
                <h4 className="text-xl font-bold mb-2">Premium Comfort</h4>
                <p className="text-sm text-on-surface-variant">
                  Imported Japanese Takara Belmont chairs for the ultimate seating
                  experience.
                </p>
              </motion.div>
              <motion.div
                whileInView={{ opacity: 1, scale: 1 }}
                initial={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="md:col-span-1 bg-secondary text-on-primary p-8 rounded-lg"
              >
                <Clock className="text-3xl mb-4 w-8 h-8" />
                <h4 className="text-xl font-bold mb-2">Punctual Appointments</h4>
                <p className="text-sm opacity-80">
                  We value your time. Our booking system ensures zero wait times
                  and seamless check-ins.
                </p>
              </motion.div>
              <motion.div
                whileInView={{ opacity: 1, scale: 1 }}
                initial={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="md:col-span-2 bg-surface-container-high p-8 rounded-lg flex items-center gap-8"
              >
                <div className="hidden sm:block w-32 h-32 rounded-full overflow-hidden flex-shrink-0 relative">
                  <Image
                    alt="Grooming Products"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBha8iqt0Nh9j63sedLcdKTCBdTvxPPKybjpwDJ__1rtuqkt94YXgxIAQckT8OUh35TM4lkk30_99nsArKUIKvatM7RedFNTDXHRsexcxIJDl3ZChWsn6thSVYdiU0tRvGg_ZhmFrwMCPS0_NRH8ymVLIeM_Yz3NtOtb9dZGZhYHC3prh8QFcf8DLdAT2FfMnwdAXdkTcR1oL8eRJvj9s-1L7f0dtrVqrY6rPGFJE0zSmJuleUq2EcNi0MHPHANf1g3D5eGhjAulrvy"
                    fill
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">World-Class Products</h4>
                  <p className="text-sm text-on-surface-variant">
                    We exclusively use premium brands like Baxter of California and
                    Layrite to maintain your style long after you leave.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Verified Google Reviews */}
        <section
          className="py-32 bg-surface-container-low overflow-hidden"
          id="reviews"
        >
          <div className="max-w-7xl mx-auto px-8 relative">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold">What Kellyville Says</h2>
            </div>
            <div className="flex flex-wrap gap-8 justify-center">
              {/* Review 1 */}
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="w-full md:w-[400px] bg-surface-container-lowest p-10 rounded-lg shadow-sm border border-outline-variant/10"
              >
                <div className="flex gap-1 text-primary mb-6">
                  <Star className="fill-current" size={20} />
                  <Star className="fill-current" size={20} />
                  <Star className="fill-current" size={20} />
                  <Star className="fill-current" size={20} />
                  <Star className="fill-current" size={20} />
                </div>
                <p className="text-lg italic mb-8 leading-relaxed">
                  &quot;Best cut I&apos;ve had in years. The attention to detail is
                  insane, and the vibe is just right. Finally a proper barbershop
                  in Kellyville.&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center font-bold text-primary">
                    JD
                  </div>
                  <div>
                    <h4 className="font-bold">James Dalton</h4>
                    <span className="text-xs uppercase tracking-widest text-on-surface-variant">
                      Verified Local Guide
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Review 2 */}
              <motion.div
                whileInView={{ opacity: 1, y: 32 }}
                initial={{ opacity: 0, y: 82 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-full md:w-[400px] bg-surface-container-lowest p-10 rounded-lg shadow-sm border border-outline-variant/10 md:translate-y-8"
              >
                <div className="flex gap-1 text-primary mb-6">
                  <Star className="fill-current" size={20} />
                  <Star className="fill-current" size={20} />
                  <Star className="fill-current" size={20} />
                  <Star className="fill-current" size={20} />
                  <Star className="fill-current" size={20} />
                </div>
                <p className="text-lg italic mb-8 leading-relaxed">
                  &quot;The ritual hot towel shave is an absolute game changer. Felt
                  like a new man walking out. Professionalism at its finest.&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center font-bold text-primary">
                    MT
                  </div>
                  <div>
                    <h4 className="font-bold">Mark Thompson</h4>
                    <span className="text-xs uppercase tracking-widest text-on-surface-variant">
                      Regular Client
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Instagram Section */}
        <section className="py-32 bg-background" id="gallery">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-4xl font-bold">The Gallery</h2>
              <Link
                className="text-primary font-bold flex items-center gap-2 hover:underline"
                href="#"
              >
                Follow @thegroomingroom_kv
                <ArrowRight size={20} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "https://lh3.googleusercontent.com/aida-public/AB6AXuCIqUsCLZPxbl3zr_VxMn0gOqdUFYtthTIPUT8EYYJKJNoO9ALEBQBicPGdV-TISHKc8xqDZzgGYypzdYD4Ap3XIZqGem5O_ER0oNM1gaJ0-1N-cc74xjIvJddjQ_JPFG-HxChgHpTBB-jaPJnkhCaRQtNDjGTBivMoH3oeTNZp4lk7o4OhBKSiBNMvUKBggxqaFNzEuw6ypTE1yhJDpB_Tl6d3CQ5-Fp1YMDZ3t9pthL2D_CelSVZ1kV3O6SFZblzHyr67ySBbL7Cc",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuDoCdwPTE6E12LO1N_TErqGzblv36-InlaNJAYibTKfRgSGipRsQ0_IEt3giOaUWbrtfanWlczIxxQRVmqD0aBbuezEPGY7BmW-O7yke6DMRR75eFWRxNTaxyZFjtCwtChizX7jQAyELQn0vb4n2MD0BvFbkcPgvhIa_PEElSeu3smVxLaAWgurdXVd5S93CCsb9mEjwykMnF9Cn_JlLYjxYMo1ehQN5R1CrPPYwG1xQj8XO5AA2HBOPFxlUd51HeLNtcWrHqXJEw8Y",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuDMJvVqNA0KhrqZKAPK5f3viJAWAbfcWZuNE9kryl2scqgO0LQ77zlZR1aqx3UmXvrgCM7hnTBcobNzeHtDV98ziWRb-ENYfp5oszPe-aNtsjn5r9Ry567Q2ip79ZySSvYnzx_YC7GjdQcWEFWKjAg7ZJeYttRRkwzJjV6EIgRNGgV1AXUx7elc6AeUsGlImV5UPLsa00oXg4ceXZ7_5BI_jJs2enNLBqpuENm6AgOhYOMSEuvmNruUHJXQwd5mttrFRrGkeuouJzDp",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuDA6t-go6eeMrm8cDox05sP9UPL914XRk3GBO3LP8Y054Hl02bfynVL6sM7KtfpFpHuX2CYoWu_2mLuSbfY3HHLWo50kYwzQu0jch1kSCiU8L_Xlmqw2fNW6jAGWWYkuxlxDOYUA7dlX_FFcDzsdn62t_Fu9fyIgkAYiEJLEQt9g84pXWrD-s1R7Sjy0TTC0w9d7-A9ErNZoebwxBS83UJtCYjGo_gW1sfgpqU0dnImwtfL9V7LiqBAghk4g2QHDX8_O27lzzJcbfic",
              ].map((src, i) => (
                <motion.div
                  key={i}
                  whileInView={{ opacity: 1, scale: 1 }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="relative aspect-square rounded-lg overflow-hidden"
                >
                  <Image
                    alt="Instagram Post"
                    className="w-full h-full object-cover"
                    src={src}
                    fill
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Hours */}
        <section className="py-32 bg-surface-container relative" id="location">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row gap-20">
              <div className="w-full md:w-1/3">
                <h2 className="text-5xl font-extrabold mb-12">Find Us</h2>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-primary font-bold uppercase tracking-widest text-xs mb-2">
                      Address
                    </h4>
                    <p className="text-xl">
                      Shop 4, 12 Windsor Rd,
                      <br />
                      Kellyville NSW 2155
                    </p>
                  </div>
                  <div>
                    <h4 className="text-primary font-bold uppercase tracking-widest text-xs mb-4">
                      Trading Times
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                        <span>Mon - Wed</span>
                        <span>9:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                        <span className="font-bold">Thursday</span>
                        <span className="font-bold">9:00 AM - 9:00 PM</span>
                      </div>
                      <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                        <span>Friday</span>
                        <span>9:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                        <span>Saturday</span>
                        <span>8:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between pb-2">
                        <span>Sunday</span>
                        <span>Closed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-2/3 h-[500px] rounded-lg overflow-hidden grayscale relative">
                <Image
                  alt="Map location"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbGtszcb8IgBwZEmjV6vsCeC2pz3FdK2P-661W7wYlSpxMF_mmszXXpwRbPYuh8YEj68c0O6pjeKlZyfQdX22hBM0UolU3akuGZTMVZLljtWNMBPI1T1qJbcXnUpLh_IlZGu0svS_dIIm5gvAYisVmu37N3tEigwENcYX2-OT02y1qcTEHRDqg8obyQhXfBDKizzffYAFaaVqUh7VC7Iot_O50d42FNPG-JNye3eQsut73Gu6ysrlgHTP_uiGD-e8ePNAgx1e1kRkI"
                  fill
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Blogs Preview */}
        <section className="py-32 bg-background" id="journal">
          <div className="max-w-7xl mx-auto px-8">
            <div className="mb-16">
              <span className="text-primary font-bold uppercase tracking-widest text-xs">
                The Journal
              </span>
              <h2 className="text-4xl font-bold mt-2">Grooming Wisdom</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <article className="group cursor-pointer">
                <div className="aspect-video rounded-lg overflow-hidden mb-6 relative">
                  <Image
                    alt="Blog Post"
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXBXCwfI-etg-hM_31lMqENX5TXHzTRzDDGmD5PKfHI80tOUYAv7IyEWzRhvsv7M3WXejrP4xx1RpvDoypYltcLKSbXQ4XTTFcfqbwW-LOGoFHgfVhhnMZ02pp9NfjRUU8vb5yscVQeYxbOOnJr-a1TKMXlwZgxIXkUlO6RBBRn-UvYoBtOSfVw5Imh6BfCiiDDi91LddJqfdGW4kjmCMHhc0EI8fePGx4yzGUSw_H2TR7rZXBwcUp8e0iVSprycctjZgz9WjVNbgY"
                    fill
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-primary font-bold text-xs uppercase tracking-widest">
                  Maintenance
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-4 group-hover:text-primary transition-colors">
                  How to maintain your fade between visits
                </h3>
                <p className="text-on-surface-variant text-sm line-clamp-2">
                  Keeping that sharp edge requires a specific routine. Here&apos;s
                  our top 5 tips for at-home maintenance.
                </p>
              </article>
              <article className="group cursor-pointer">
                <div className="aspect-video rounded-lg overflow-hidden mb-6 relative">
                  <Image
                    alt="Blog Post"
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwwtR1xW4DC17QpwLKEolbNgMCW0iVhw9xNPnTxqKzMy6hyaxN8opm7wvCTm5uxejVSjIoAOwfp8opqx8KRn1hSbt5ERqS-SKWS6eUCZ4_32wkBibVpFe_SoFCUHM3l97K-1Mn91VrMPvJd0m8ImXuorT6-iX-xzLGkw9DkV1m8wme_2nwWW84qK2EKMSnOO8J8jlx66F0xaQMugqSHHgMH75vP3aXObbeaErR2vRZCRTQ0C5ZRN5auv6KGyHA1euoBwvazS_oVDkZ"
                    fill
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-primary font-bold text-xs uppercase tracking-widest">
                  Trends
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-4 group-hover:text-primary transition-colors">
                  2024 Style Forecast: The return of the classic
                </h3>
                <p className="text-on-surface-variant text-sm line-clamp-2">
                  Texture is taking over. Discover why the side-part is making a
                  sophisticated comeback this year.
                </p>
              </article>
              <article className="group cursor-pointer">
                <div className="aspect-video rounded-lg overflow-hidden mb-6 relative">
                  <Image
                    alt="Blog Post"
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIEI1N-2WoCi9-uWcdT7gDaKoQY3Q69w54eVFPk3Pot8XDY1Kts0yESiT8tIkJ-He-22EEm2gvJY8gzWqtjpBVNiURORvGWkUys6U-cztmulY0Mg7NOWN35MaP4ckjBGJHls41C0IghmsbGrOmwXCLCDteDVWvah_Kmc9ZrCXsKOxkeWOlFwBsKftDCZl0pZHMfOmrlDUwj9J8ml4zvSjZNze9I1Fb6kmuBo85gS1YsdMfEybdqcah8uj-zP6uL-zo-Rs9UpayIA9a"
                    fill
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-primary font-bold text-xs uppercase tracking-widest">
                  Product Guide
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-4 group-hover:text-primary transition-colors">
                  Choosing the right pomade for your hair type
                </h3>
                <p className="text-on-surface-variant text-sm line-clamp-2">
                  Water-based vs Oil-based? Matte or Shine? We break down the
                  science of hair styling products.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* About Us */}
        <section className="py-32 bg-surface-dim/30">
          <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row gap-20 items-center">
            <div className="w-full md:w-1/2 relative h-[600px] rounded-xl shadow-2xl overflow-hidden">
              <Image
                alt="The Owner"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpzDyvKGLuGLDYhGIneGyswette1ZyhUrqhd28244nK5k2MwtzsQ5lp-w5vZH9i47sJsd2BCdMv_cukMQ6lupEWhKTpwHJwOacS5o0eLC14SrGuhnxKjNTQxa1IpX1QQhzeT1hgbJHKJP9yMnd_ZnYnvkoYdCXh-F_hIvNbr_YLXl9otEqdtg71noc338JB8cQp474XlKAwsUJYD2K5hWlRPgAe3WvtSMj9Jz8fulGQysID0OXMl4bj7DijQHUrmHu4oTrQSHilfQL"
                fill
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-primary font-bold uppercase tracking-widest text-xs">
                Our Story
              </span>
              <h2 className="text-5xl font-extrabold mt-4 mb-8">
                Crafted with Soul.
              </h2>
              <p className="text-xl text-on-surface-variant mb-6 leading-relaxed">
                Founded by Julian Rossi in 2018, The Grooming Room was born out of
                a desire to bring high-end editorial barbering back to the local
                community.
              </p>
              <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
                We believe that a man&apos;s grooming ritual should be more than
                just a chore—it should be a moment of stillness in a fast-paced
                world. Our Kellyville atelier is designed to be that haven. We
                combine heritage skills with a forward-thinking aesthetic to
                ensure every client leaves feeling like the best version of
                themselves.
              </p>
              <div className="flex items-center gap-6">
                <div className="border-l-4 border-primary pl-6">
                  <span className="block text-2xl font-bold">Julian Rossi</span>
                  <span className="text-on-surface-variant">
                    Founder &amp; Head Barber
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#F5F3F0] w-full pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="text-xl font-bold text-[#1B1C1A] mb-6">
              The Grooming Room
            </div>
            <p className="text-[#1B1C1A]/60 text-sm leading-relaxed mb-8">
              Elevating the standards of barbering in Kellyville since 2018.
              Tradition meets modernity.
            </p>
            <div className="flex gap-4">
              <Link
                className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors"
                href="#"
              >
                <Globe size={18} />
              </Link>
              <Link
                className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors"
                href="#"
              >
                <Camera size={18} />
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.1em] mb-6">
              Quick Links
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  className="text-[#1B1C1A]/60 hover:text-[#1B1C1A] transition-all text-sm"
                  href="#services"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  className="text-[#1B1C1A]/60 hover:text-[#1B1C1A] transition-all text-sm"
                  href="#reviews"
                >
                  Client Reviews
                </Link>
              </li>
              <li>
                <Link
                  className="text-[#1B1C1A]/60 hover:text-[#1B1C1A] transition-all text-sm"
                  href="#location"
                >
                  Find Us
                </Link>
              </li>
              <li>
                <Link
                  className="text-[#1B1C1A]/60 hover:text-[#1B1C1A] transition-all text-sm"
                  href="#journal"
                >
                  Grooming Blog
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.1em] mb-6">
              Policies
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  className="text-[#1B1C1A]/60 hover:text-[#1B1C1A] transition-all text-sm"
                  href="#"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  className="text-[#1B1C1A]/60 hover:text-[#1B1C1A] transition-all text-sm"
                  href="#"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  className="text-[#1B1C1A]/60 hover:text-[#1B1C1A] transition-all text-sm"
                  href="#"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  className="text-[#1B1C1A]/60 hover:text-[#1B1C1A] transition-all text-sm"
                  href="#"
                >
                  Sustainability
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.1em] mb-6">
              The Newsletter
            </h4>
            <p className="text-sm text-[#1B1C1A]/60 mb-6">
              Join our list for exclusive tips and priority bookings.
            </p>
            <div className="flex gap-2">
              <input
                className="bg-surface-container border-none rounded-full px-4 py-2 text-sm w-full focus:ring-1 focus:ring-primary outline-none"
                placeholder="Email address"
                type="email"
              />
              <button className="bg-primary text-on-primary p-2 rounded-full flex items-center justify-center">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-20 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#1B1C1A]/40 text-xs">
            © 2024 The Grooming Room. Crafted for the Modern Gentleman.
          </p>
          <div className="flex gap-6 text-xs text-[#1B1C1A]/40">
            <span>Designed with Soul</span>
            <span>Kellyville, NSW</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
