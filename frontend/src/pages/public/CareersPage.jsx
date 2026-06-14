import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sendJobApplicationEmail } from "../../lib/emailjsService";
import toast from "react-hot-toast";
import {
  HiOutlineBriefcase,
  HiOutlineLocationMarker,
  HiOutlineClock,
  HiX,
  HiOutlineExternalLink,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
} from "react-icons/hi";
import {
  MdOutlineRocketLaunch,
  MdOutlineWorkOutline,
  MdOutlineMenuBook,
  MdOutlineStarOutline,
} from "react-icons/md";
import { FiArrowRight, FiCheck } from "react-icons/fi";

// ── Static jobs ───────────────────────────────────────────────────────
const JOBS = [
  {
    id: "j1",
    title: "Full Stack Developer",
    department: "Engineering",
    location: "Varanasi, UP (Hybrid)",
    type: "Full-Time",
    experience: "2–4 years",
    salary: "₹6L–₹12L p.a.",
    description:
      "Build and maintain the Atithya platform using MERN stack. Work across schemas, APIs, and React UIs.",
    requirements: ["React", "Node.js", "MongoDB", "REST APIs", "Git"],
  },
  {
    id: "j2",
    title: "Business Development Executive",
    department: "Sales",
    location: "Mumbai / Delhi (Field)",
    type: "Full-Time",
    experience: "1–3 years",
    salary: "₹4L–₹8L + Incentives",
    description:
      "Drive hotel & resort partnerships across India. Be the face of Atithya in your territory.",
    requirements: [
      "B2B Sales",
      "Hospitality Knowledge",
      "CRM Tools",
      "Communication",
    ],
  },
  {
    id: "j3",
    title: "UX/UI Designer",
    department: "Design",
    location: "Remote",
    type: "Full-Time",
    experience: "2–3 years",
    salary: "₹5L–₹9L p.a.",
    description:
      "Design intuitive interfaces for the Atithya platform. You care about every pixel and interaction.",
    requirements: ["Figma", "Adobe XD", "Wireframing", "Design Systems"],
  },
  {
    id: "j4",
    title: "Hospitality Operations Consultant",
    department: "Customer Success",
    location: "Pan India",
    type: "Contract",
    experience: "5+ years",
    salary: "₹60K–₹1.2L/month",
    description:
      "Help hospitality clients implement and optimise Atithya for their operations.",
    requirements: [
      "Hotel Operations",
      "PMS Knowledge",
      "Training",
      "Process Optimisation",
    ],
  },
  {
    id: "j5",
    title: "Marketing & Content Intern",
    department: "Marketing",
    location: "Varanasi (On-site)",
    type: "Internship",
    experience: "0–1 years",
    salary: "₹8K–₹12K/month",
    description:
      "Create content for social media, blog, and marketing materials at a fast-moving startup.",
    requirements: ["Content Writing", "Social Media", "Canva", "SEO Basics"],
  },
];

const TYPE_COLOR = {
  "Full-Time": "bg-blue-100 text-blue-700",
  Contract: "bg-purple-100 text-purple-700",
  Internship: "bg-orange-100 text-orange-700",
};

const BENEFITS = [
  {
    icon: MdOutlineRocketLaunch,
    title: "Fast Career Growth",
    desc: "Work on high-impact projects and grow rapidly with the company.",
    color: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    icon: MdOutlineWorkOutline,
    title: "Flexible Remote Culture",
    desc: "Collaborate from anywhere with a remote-first, async-friendly environment.",
    color: "bg-teal-50 text-teal-600 border-teal-100",
  },
  {
    icon: MdOutlineMenuBook,
    title: "Continuous Learning",
    desc: "Access courses, certifications, and learning resources — fully sponsored.",
    color: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    icon: MdOutlineStarOutline,
    title: "Ownership & Rewards",
    desc: "Contribute meaningfully and grow with the company through ESOPs.",
    color: "bg-purple-50 text-purple-600 border-purple-100",
  },
];

// ── Apply Modal ───────────────────────────────────────────────────────
function ApplyModal({ job, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    resumeUrl: "",
    coverLetter: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (form.resumeUrl && !/^https?:\/\//i.test(form.resumeUrl))
      e.resumeUrl = "Must start with http:// or https://";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await sendJobApplicationEmail({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        resumeUrl: form.resumeUrl.trim(),
        coverLetter: form.coverLetter.trim(),
        jobTitle: job.title,
        department: job.department,
      });
      setDone(true);
    } catch (err) {
      toast.error(err.message || "Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
      >
        <div className="bg-navy px-6 py-4 flex items-center justify-between flex-shrink-0">
          <div>
            <h3 className="font-cinzel text-gold text-base">
              Apply for Position
            </h3>
            <p className="text-[#9BB0C9] text-xs mt-0.5">
              {job.title} · {job.department}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#9BB0C9] hover:text-ivory transition-colors"
          >
            <HiX size={19} />
          </button>
        </div>

        {done ? (
          <div className="p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <FiCheck className="text-green-500" size={24} />
            </div>
            <h3 className="font-cinzel text-navy text-lg mb-2">
              Application Submitted!
            </h3>
            <p className="text-gray-500 text-sm mb-1">
              Your application has been sent to our HR team
            </p>
            <p className="text-gray-400 text-xs mb-6">
              We'll review and get back to you in 5–7 business days.
            </p>
            <button
              onClick={onClose}
              className="btn-gold px-6 py-2 rounded-xl text-sm"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="overflow-y-auto flex-1 p-6 space-y-4">
            {/* Position (pre-filled, read-only) */}
            <div>
              <label className="label-field">Position Applying For</label>
              <input
                type="text"
                className="input-field bg-gray-50 cursor-default"
                value={job.title}
                readOnly
              />
            </div>

            {/* Name */}
            <div>
              <label className="label-field">Full Name *</label>
              <input
                type="text"
                className="input-field"
                placeholder="Your full name"
                value={form.name}
                onChange={set("name")}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="label-field">Email Address *</label>
              <input
                type="email"
                className="input-field"
                placeholder="your@email.com"
                value={form.email}
                onChange={set("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="label-field">Phone Number *</label>
              <input
                type="tel"
                className="input-field"
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={set("phone")}
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Resume URL */}
            <div>
              <label className="label-field">
                Resume URL
                <span className="text-gray-400 font-normal ml-1">
                  (optional)
                </span>
              </label>
              <div className="relative">
                <input
                  type="url"
                  className="input-field pr-9"
                  placeholder="https://drive.google.com/... or LinkedIn profile"
                  value={form.resumeUrl}
                  onChange={set("resumeUrl")}
                />
                <HiOutlineExternalLink
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300"
                  size={15}
                />
              </div>
              {errors.resumeUrl && (
                <p className="text-red-500 text-xs mt-1">{errors.resumeUrl}</p>
              )}
              <p className="text-gray-400 text-xs mt-1">
                Share a Google Drive, Dropbox, LinkedIn, or personal website
                link.
              </p>
            </div>

            {/* Cover Letter */}
            <div>
              <label className="label-field">
                Cover Letter / Message{" "}
                <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <textarea
                rows={3}
                className="input-field resize-none"
                placeholder="Why are you a great fit for this role?"
                value={form.coverLetter}
                onChange={set("coverLetter")}
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="btn-gold w-full py-3 rounded-xl text-sm font-semibold disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// ── Job row (compact table-like card) ────────────────────────────────
function JobRow({ job, onApply }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white border border-gray-100 rounded-xl hover:border-gold/30 hover:shadow-md transition-all duration-200"
    >
      {/* Main row */}
      <div className="flex flex-wrap items-center gap-3 p-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-cinzel text-navy text-sm font-semibold">
              {job.title}
            </h3>
            <span
              className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${TYPE_COLOR[job.type] || "bg-gray-100 text-gray-600"}`}
            >
              {job.type}
            </span>
          </div>
          <div className="flex flex-wrap gap-3 mt-1">
            <span className="flex items-center gap-1 text-gray-400 text-xs">
              <HiOutlineLocationMarker size={11} />
              {job.location}
            </span>
            <span className="flex items-center gap-1 text-gray-400 text-xs">
              <HiOutlineBriefcase size={11} />
              {job.experience}
            </span>
            {job.salary && (
              <span className="flex items-center gap-1 text-gray-400 text-xs">
                <HiOutlineClock size={11} />
                {job.salary}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-gray-400 hover:text-gold transition-colors p-1"
          >
            {expanded ? (
              <HiOutlineChevronUp size={16} />
            ) : (
              <HiOutlineChevronDown size={16} />
            )}
          </button>
          <button
            onClick={() => onApply(job)}
            className="btn-gold text-xs py-1.5 px-4 rounded-lg flex items-center gap-1 group"
          >
            Apply{" "}
            <FiArrowRight
              size={12}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </button>
        </div>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-gray-50 pt-3">
              <p className="text-gray-500 text-xs leading-relaxed mb-3">
                {job.description}
              </p>
              {job.requirements?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {job.requirements.map((r) => (
                    <span
                      key={r}
                      className="bg-navy/5 text-navy text-xs px-2 py-0.5 rounded-full"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────
export default function CareersPage() {
  const [selected, setSelected] = useState(null);
  const [deptFilter, setDeptFilter] = useState("All");

  const departments = ["All", ...new Set(JOBS.map((j) => j.department))];
  const filtered =
    deptFilter === "All"
      ? JOBS
      : JOBS.filter((j) => j.department === deptFilter);

  return (
    <div className="pt-16">
      {/* Compact Hero */}
      <section className="bg-navy py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-gold text-xs tracking-[3px] uppercase font-medium mb-3">
              Join Our Team
            </p>
            <h1 className="font-cinzel text-3xl sm:text-4xl text-ivory mb-3">
              Build the Future of{" "}
              <span className="text-gold">Indian Hospitality</span>
            </h1>
            <div className="w-12 h-0.5 bg-gold mx-auto mb-4" />
            <p className="text-[#9BB0C9] text-sm max-w-xl mx-auto leading-relaxed">
              Fast-growing startup. Real impact. Meaningful work. Join us.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits — 2×2 icon cards */}
      <section className="py-10 bg-ivory border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BENEFITS.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start gap-4 bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <div className="w-11 h-11 rounded-xl border border-gold/20 bg-gold/10 text-gold flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="font-semibold text-navy text-sm mb-1">
                    {title}
                  </p>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-12 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="section-heading text-xl sm:text-2xl">
                Open Positions
              </h2>
              <p className="text-gray-400 text-xs mt-1">
                {JOBS.length} openings across {departments.length - 1}{" "}
                departments
              </p>
            </div>
            {/* Dept filter pills */}
            <div className="flex flex-wrap gap-1.5">
              {departments.map((d) => (
                <button
                  key={d}
                  onClick={() => setDeptFilter(d)}
                  className={`text-xs px-3 py-1 rounded-full border transition-all ${deptFilter === d ? "bg-navy text-ivory border-navy" : "border-gray-200 text-gray-500 hover:border-gold"}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {filtered.map((job) => (
              <JobRow key={job.id} job={job} onApply={setSelected} />
            ))}
          </div>

          {/* Open application */}
          <div className="mt-8 bg-navy rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-cinzel text-ivory text-base mb-1">
                Don't see your role?
              </h3>
              <p className="text-[#9BB0C9] text-xs">
                We're always looking for exceptional talent. Send us your CV.
              </p>
            </div>
            <a
              href="mailto:sriperumal.aperio@gmail.com"
              className="btn-gold text-sm px-5 py-2 rounded-xl whitespace-nowrap flex-shrink-0"
            >
              Send Open Application
            </a>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <ApplyModal job={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
