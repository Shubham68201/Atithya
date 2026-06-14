import { useState } from "react";
import { motion } from "framer-motion";
import { sendContactEmail, sendDemoEmail } from "../../lib/emailjsService";
import toast from "react-hot-toast";
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck } from "react-icons/fi";

const PROPERTY_TYPES = ["Hotel","Resort","Homestay","Boutique Property","Guest House","Chain","Hostel","Service Apartment","Other"];

// ── Shared input helper ───────────────────────────────────────────────
const F = ({ label, error, required, children }) => (
  <div>
    <label className="label-field">{label}{required && " *"}</label>
    {children}
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

function SuccessState({ title, text, onReset }) {
  return (
    <motion.div initial={{ opacity:0, scale:0.96 }} animate={{ opacity:1, scale:1 }} className="py-10 text-center">
      <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
        <FiCheck className="text-green-500" size={22}/>
      </div>
      <h3 className="font-cinzel text-navy text-lg mb-1">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-4">{text}</p>
      <button onClick={onReset} className="text-gold text-sm hover:underline">Send another</button>
    </motion.div>
  );
}

// ── Contact form ──────────────────────────────────────────────────────
function ContactForm() {
  const blank = { name:"", email:"", phone:"", subject:"", message:"" };
  const [form, setForm]     = useState(blank);
  const [errors, setErrors] = useState({});
  const [loading,setLoading]= useState(false);
  const [done,   setDone]   = useState(false);

  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name required";
    if (!form.email.trim())   e.email   = "Email required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.subject.trim()) e.subject = "Subject required";
    if (form.message.trim().length < 10) e.message = "Min 10 characters";
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoading(true);
    try {
      await sendContactEmail(form);
      setDone(true);
    } catch (err) {
      toast.error(err.message || "Failed. Please try again.");
    } finally { setLoading(false); }
  };

  if (done) return <SuccessState
    title="Message Received!"
    text="Your message has been sent to our team. We'll respond within 24 business hours."
    onReset={() => { setDone(false); setForm(blank); }}
  />;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <F label="Full Name" required error={errors.name}>
          <input type="text" className="input-field" placeholder="Your name" value={form.name} onChange={set("name")}/>
        </F>
        <F label="Email" required error={errors.email}>
          <input type="email" className="input-field" placeholder="your@email.com" value={form.email} onChange={set("email")}/>
        </F>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <F label="Phone" error={errors.phone}>
          <input type="tel" className="input-field" placeholder="Mobile number" value={form.phone} onChange={set("phone")}/>
        </F>
        <F label="Subject" required error={errors.subject}>
          <input type="text" className="input-field" placeholder="What's this about?" value={form.subject} onChange={set("subject")}/>
        </F>
      </div>
      <F label="Message" required error={errors.message}>
        <textarea rows={4} className="input-field resize-none" placeholder="Your message..." value={form.message} onChange={set("message")}/>
      </F>
      <button onClick={submit} disabled={loading}
        className="btn-gold w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm disabled:opacity-60">
        <FiSend size={14}/>{loading ? "Sending..." : "Send Message"}
      </button>
    </div>
  );
}

// ── Demo form ─────────────────────────────────────────────────────────
function DemoForm() {
  const blank = { companyName:"", contactPerson:"", email:"", phone:"", propertyType:"", numberOfProperties:"", message:"" };
  const [form, setForm]     = useState(blank);
  const [errors, setErrors] = useState({});
  const [loading,setLoading]= useState(false);
  const [done,   setDone]   = useState(false);

  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.companyName.trim())   e.companyName   = "Company name required";
    if (!form.contactPerson.trim()) e.contactPerson = "Contact person required";
    if (!form.email.trim())         e.email         = "Email required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim() || form.phone.trim().length < 10) e.phone = "Valid phone required";
    if (!form.propertyType)         e.propertyType  = "Select property type";
    if (!form.numberOfProperties || parseInt(form.numberOfProperties) < 1) e.numberOfProperties = "Enter number of properties";
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoading(true);
    try {
      await sendDemoEmail({ ...form, numberOfProperties: parseInt(form.numberOfProperties) });
      setDone(true);
    } catch (err) {
      toast.error(err.message || "Failed. Please try again.");
    } finally { setLoading(false); }
  };

  if (done) return <SuccessState
    title="Demo Request Confirmed!"
    text="Your request has been sent to our team. We'll contact you within 24–48 hours to schedule your demo."
    onReset={() => { setDone(false); setForm(blank); }}
  />;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <F label="Company / Hotel Name" required error={errors.companyName}>
          <input type="text" className="input-field" placeholder="e.g. The Grand Palace Hotel" value={form.companyName} onChange={set("companyName")}/>
        </F>
        <F label="Contact Person" required error={errors.contactPerson}>
          <input type="text" className="input-field" placeholder="Your name" value={form.contactPerson} onChange={set("contactPerson")}/>
        </F>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <F label="Email" required error={errors.email}>
          <input type="email" className="input-field" placeholder="work@email.com" value={form.email} onChange={set("email")}/>
        </F>
        <F label="Phone" required error={errors.phone}>
          <input type="tel" className="input-field" placeholder="10-digit mobile" value={form.phone} onChange={set("phone")}/>
        </F>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <F label="Property Type" required error={errors.propertyType}>
          <select className="input-field" value={form.propertyType} onChange={set("propertyType")}>
            <option value="">Select type</option>
            {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </F>
        <F label="Number of Properties" required error={errors.numberOfProperties}>
          <input type="number" min={1} className="input-field" placeholder="e.g. 1, 3, 10" value={form.numberOfProperties} onChange={set("numberOfProperties")}/>
        </F>
      </div>
      <F label="Additional Message" error={errors.message}>
        <textarea rows={3} className="input-field resize-none" placeholder="Any specific requirements or questions?" value={form.message} onChange={set("message")}/>
      </F>
      <button onClick={submit} disabled={loading}
        className="btn-gold w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm disabled:opacity-60">
        <FiSend size={14}/>{loading ? "Submitting..." : "Request Demo"}
      </button>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────
export default function ContactPage() {
  const [tab, setTab] = useState("contact");

  return (
    <div className="pt-16">
      {/* Compact hero */}
      <section className="bg-navy py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}>
            <p className="text-gold text-xs tracking-[3px] uppercase font-medium mb-3">Get In Touch</p>
            <h1 className="font-cinzel text-3xl sm:text-4xl text-ivory mb-3">
              Let's Talk About Your <span className="text-gold">Hotel's Future</span>
            </h1>
            <div className="w-12 h-0.5 bg-gold mx-auto mb-3" />
            <p className="text-[#9BB0C9] text-sm max-w-lg mx-auto">
              Have questions or want to see Atithya in action? We'd love to connect.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main content — single viewport on desktop */}
      <section className="py-12 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid lg:grid-cols-5 gap-8">

          {/* Contact info — compact left column */}
          <motion.div initial={{opacity:0,x:-16}} whileInView={{opacity:1,x:0}} viewport={{once:true}} className="lg:col-span-2 space-y-4">
            <div>
              <h2 className="font-cinzel text-navy text-xl mb-2">Contact Info</h2>
              <div className="gold-divider" />
            </div>
            {[
              { icon:FiPhone, label:"Phone",   value:"+91 8828273581",             href:"tel:+918828273581" },
              { icon:FiMail,  label:"Email",   value:"sriperumal.aperio@gmail.com",href:"mailto:sriperumal.aperio@gmail.com" },
              { icon:FiMapPin,label:"Address", value:"AIC-MFIE-IMS-BHU, Varanasi",href:null },
            ].map(({ icon:Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="text-gold" size={14}/>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">{label}</p>
                  {href
                    ? <a href={href} className="text-navy font-medium text-sm hover:text-gold transition-colors break-all">{value}</a>
                    : <p className="text-navy font-medium text-sm">{value}</p>
                  }
                </div>
              </div>
            ))}

            <div className="bg-navy rounded-xl p-4">
              <p className="text-gold text-xs tracking-wider uppercase mb-1">Incubated at</p>
              <p className="text-ivory text-sm font-medium">AIC-MFIE-IMS-BHU</p>
              <p className="text-[#9BB0C9] text-xs mt-0.5">Varanasi, Uttar Pradesh</p>
            </div>

            <div className="bg-white rounded-xl p-4 border border-gray-100">
              <p className="text-navy font-semibold text-xs mb-2 uppercase tracking-wider">Business Hours</p>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between"><span className="text-gray-400">Mon – Fri</span><span className="text-navy font-medium">9 AM – 6 PM</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Saturday</span><span className="text-navy font-medium">10 AM – 2 PM</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Sunday</span><span className="text-gray-400">Closed</span></div>
              </div>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-2">
              {[{e:"🔒",t:"Secure"},{e:"⚡",t:"24h reply"},{e:"🎁",t:"Free demo"}].map(({e,t}) => (
                <div key={t} className="bg-white rounded-lg p-2 text-center border border-gray-100">
                  <div className="text-base mb-0.5">{e}</div>
                  <p className="text-gray-400 text-[10px]">{t}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Forms — right column */}
          <motion.div initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="lg:col-span-3">
            {/* Tab switcher */}
            <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-4">
              {[{key:"contact",label:"Send Message"},{key:"demo",label:"Request Demo"}].map(({key,label})=>(
                <button key={key} onClick={() => setTab(key)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${tab===key ? "bg-white text-navy shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                  {label}
                </button>
              ))}
            </div>
            <div className="card-elegant p-5">
              {tab === "contact" ? <ContactForm /> : <DemoForm />}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
