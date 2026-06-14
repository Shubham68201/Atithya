import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCheckCircle, FiArrowRight, FiStar } from "react-icons/fi";
import {
  HiOutlineClipboardCheck, HiOutlineOfficeBuilding, HiOutlineChartBar,
  HiOutlineShieldCheck, HiOutlineUserGroup, HiOutlineLightningBolt,
} from "react-icons/hi";

const fade    = { hidden:{ opacity:0,y:24 }, show:{ opacity:1,y:0,transition:{ duration:0.55 } } };
const stagger = { show:{ transition:{ staggerChildren:0.1 } } };

const features = [
  { icon:HiOutlineClipboardCheck, title:"Smart Check-In",      desc:"Digital ID verification, e-sign, instant C-Form / FRRO generation, WhatsApp confirmation." },
  { icon:HiOutlineShieldCheck,    title:"Compliance Engine",   desc:"Never miss a deadline. Auto-track fire safety, FSSAI, police NOC, and 30+ categories." },
  { icon:HiOutlineChartBar,       title:"Operations Dashboard",desc:"Real-time operational insights across all your properties in one unified view." },
  { icon:HiOutlineOfficeBuilding, title:"Multi-Property",      desc:"Manage 1 or 100 properties. Role-based access for GMs, FOs, and compliance officers." },
  { icon:HiOutlineUserGroup,      title:"Staff Management",    desc:"Roster planning, attendance, training logs, and performance analytics — integrated." },
  { icon:HiOutlineLightningBolt,  title:"Instant Automation",  desc:"GST invoicing, night audit, OTA sync, and WhatsApp alerts — fully automated." },
];

const stats = [
  { value:"500+",    label:"Hotels & Resorts" },
  { value:"98%",     label:"Compliance Rate" },
  { value:"25+",     label:"Cities Covered" },
  { value:"10,000+", label:"Hours Saved/Month" },
];

const testimonials = [
  { name:"Rajeev Sinha",    role:"GM, Grand Palace Hotel",       text:"Check-in went from 20 minutes to 2. Our guests love it." },
  { name:"Sunita Iyer",     role:"Owner, Serenity Resorts",      text:"The compliance module alone is worth every rupee. Zero missed deadlines." },
  { name:"Manish Aggarwal", role:"Director Ops, Heritage Hotels", text:"Managing 8 properties became effortless. Everything in one place." },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* HERO — 70vh compact */}
      <section className="relative min-h-[70vh] bg-navy flex items-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gold/3 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20 pb-12 w-full">
          <motion.div initial="hidden" animate="show" variants={stagger} className="flex flex-col items-center">
            <motion.div variants={fade} className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-3 py-1 mb-5">
              <FiStar className="text-gold" size={12} />
              <span className="text-gold text-xs tracking-wider font-medium">INDIA'S FIRST UNIFIED HOSPITALITY PLATFORM</span>
            </motion.div>
            <motion.h1 variants={fade} className="font-cinzel text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ivory leading-tight mb-3">
              CHECK IN SE
              <span className="block text-gold">COMPLIANCE TAK</span>
              <span className="block text-2xl sm:text-3xl md:text-4xl mt-1">SAB AUTOMATIC</span>
            </motion.h1>
            <motion.div variants={fade} className="w-16 h-0.5 bg-gold/60 my-5" />
            <motion.p variants={fade} className="text-[#9BB0C9] text-base sm:text-lg max-w-xl leading-relaxed mb-7">
              Automating hotel operations — from guest check-in and compliance to staff management and analytics. Built for India.
            </motion.p>
            <motion.div variants={fade} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact" className="btn-gold text-sm px-7 py-3 rounded-xl flex items-center justify-center gap-2 group">
                Request a Demo <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/solutions" className="btn-outline-gold text-sm px-7 py-3 rounded-xl">Explore Solutions</Link>
            </motion.div>
            <motion.div variants={fade} className="flex flex-wrap justify-center gap-5 mt-7">
              {["No Credit Card Required","Setup in 24 Hours","Free Onboarding Support"].map(item => (
                <div key={item} className="flex items-center gap-1.5 text-[#8EA8C3] text-xs">
                  <FiCheckCircle className="text-gold" size={13} />{item}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-gold py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ value, label }) => (
            <motion.div key={label} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-center">
              <p className="font-cinzel text-2xl sm:text-3xl text-navy font-bold">{value}</p>
              <p className="text-navy/70 text-xs mt-1 font-medium">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-center mb-10">
            <p className="text-gold text-xs tracking-[3px] uppercase font-medium mb-2">What We Offer</p>
            <h2 className="section-heading text-2xl md:text-3xl mb-3">Complete Hospitality Platform</h2>
            <div className="gold-divider mx-auto" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon:Icon, title, desc }, i) => (
              <motion.div key={title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.06}}
                className="card-elegant group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 p-5">
                <div className="w-10 h-10 rounded-xl bg-navy/5 flex items-center justify-center mb-3 group-hover:bg-gold/10 transition-colors">
                  <Icon size={20} className="text-gold" />
                </div>
                <h3 className="font-cinzel text-navy text-sm font-semibold mb-1.5">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/solutions" className="btn-navy inline-flex items-center gap-2 group rounded-xl text-sm px-6 py-2.5">
              View All Features <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-14 bg-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-center mb-10">
            <p className="text-gold text-xs tracking-[3px] uppercase font-medium mb-2">Simple Onboarding</p>
            <h2 className="section-heading text-ivory text-2xl md:text-3xl mb-3">Get Started in 3 Steps</h2>
            <div className="gold-divider mx-auto" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step:"01", title:"Request Demo",    desc:"Fill a quick form. Our team contacts you within 24 hours." },
              { step:"02", title:"Onboarding Call", desc:"We set up your property profile and train your core team." },
              { step:"03", title:"Go Live",         desc:"Start using Atithya from Day 1 with dedicated support." },
            ].map(({ step, title, desc }, i) => (
              <motion.div key={step} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
                className="text-center">
                <div className="w-14 h-14 rounded-full border-2 border-gold/40 bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <span className="font-cinzel text-lg text-gold font-bold">{step}</span>
                </div>
                <h3 className="font-cinzel text-ivory text-base mb-2">{title}</h3>
                <p className="text-[#8EA8C3] text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-14 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-center mb-10">
            <p className="text-gold text-xs tracking-[3px] uppercase font-medium mb-2">Testimonials</p>
            <h2 className="section-heading text-2xl md:text-3xl mb-3">Trusted by Hoteliers</h2>
            <div className="gold-divider mx-auto" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map(({ name, role, text }, i) => (
              <motion.div key={name} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.08}}
                className="card-elegant p-5">
                <div className="flex gap-0.5 mb-3">
                  {Array(5).fill(null).map((_,j) => <FiStar key={j} className="text-gold" size={12} style={{fill:"#C8A25D"}} />)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">"{text}"</p>
                <p className="font-semibold text-navy text-sm">{name}</p>
                <p className="text-gray-400 text-xs mt-0.5">{role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(200,162,93,0.07)_0%,_transparent_70%)] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h2 className="font-cinzel text-2xl sm:text-3xl text-ivory mb-3">
              Ready to Automate?<br /><span className="text-gold">500+ Hotels Already Have.</span>
            </h2>
            <p className="text-[#9BB0C9] text-sm mb-6">Join India's leading hospitality operations platform.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact" className="btn-gold px-7 py-3 text-sm rounded-xl flex items-center justify-center gap-2 group">
                Book a Free Demo <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="btn-outline-gold px-7 py-3 text-sm rounded-xl">Learn More</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
