import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Award, Globe, ShieldCheck, ChevronRight, Linkedin } from 'lucide-react';

const data = {
  name: "Luna Wang",
  title: "Legal Professional",
  contact: {
    phone: "(669) 388-1530",
    email: "yuewang0106@berkeley.edu",
    location: "San Francisco Bay Area",
    linkedin: "https://www.linkedin.com/in/yue-luna-wang",
  },
  summary: "Results-driven legal professional with expertise in cross-border investments, M&A transactions, and regulatory compliance. Admitted to the PRC Bar and sitting for the California Bar in 2026. Fluent in Mandarin, English, and Spanish.",
  education: [
    {
      school: "University of California, Berkeley, School of Law",
      degree: "Masters of Laws – LL.M.",
      date: "Aug 2024 to May 2025",
      details: [
        "Selected Courses: Evidence; Civil Procedure for LLM; Litigating Class Actions; Oral Advocacy; Advanced Legal Writing; Estates and Trusts; Business Associations; Real Estate Transactions & Litigation",
        "Activities: Associate Editor, Berkeley Journal of International Law; Member, Berkeley Immigration Group (assisted with citizenship, asylum, and reentry cases for deported veterans)."
      ]
    },
    {
      school: "Renmin University of China, Beijing, China",
      degree: "Juris Master (International Law)",
      date: "Sept 2020 to Jun 2023",
      details: [
        "Honors: GPA (3.91/4.0), ranked 4/168; First Prize, Renmin University Academic Scholarship, 2021, 2022",
        "Activities: Research Assistant, U.S. Dept. of the Treasury Economic Sanctions Research Project (2020-2023); Volunteer, Beijing Haidian District People's Court (2020-2023)"
      ]
    },
    {
      school: "Nanjing University, Jiangsu, China",
      degree: "Bachelor of Arts (Spanish)",
      date: "Sept 2015 to Jun 2019",
      details: []
    }
  ],
  experience: [
    {
      company: "Han Kun LLP",
      location: "Palo Alto, California",
      title: "Associate",
      date: "Sep 2025 – Present",
      responsibilities: [
        "Drafted and negotiated core transaction documents (SPA, SHA and related agreements) in cross-border investments and M&A transactions involving multi-jurisdictional parties and multimillion-dollar deal values.",
        "Led regulatory and export-control analyses for key suppliers, including an Entity List designee, assessing ECCN classifications, licensing exposure, and sanctions risks.",
        "Drafted substantial portions of F-1 registration statements for three U.S. IPO projects, including Business, Risk Factors, and Regulatory Overview sections.",
        "Supported restructuring and due diligence of two U.S. subsidiaries of a pharmaceutical group, conducting governance and contract review under Delaware law."
      ]
    },
    {
      company: "East Bay Community Law Center",
      location: "Berkeley, California",
      title: "Student Extern, Housing Clinic",
      date: "Jan 2025 to May 2025",
      responsibilities: [
        "Conducted Pro Per Appointments: Assisted low-income tenants in Unlawful Detainer litigation by conducting intakes, preparing motions, drafting answers, and serving legal documents to opposing counsel and courts.",
        "Staffed Hayward Courthouse Clinic: Supported unrepresented tenants negotiate with the opposing counsel and draft settlement agreements. Secured a settlement waiving $18,000 in back rent and granting two extra months to relocate.",
        "Performed Legal Research: Analyzed HUD’s rules on prorated rent for mixed-immigration status households receiving federal subsidies and potential risks under new presidential policies."
      ]
    },
    {
      company: "Pinsent Masons LLP",
      location: "Shanghai, China",
      title: "Associate (Promoted from Intern in Jun 2023), Transactional Service Group",
      date: "Aug 2022 to Jan 2024",
      responsibilities: [
        "Directly advised clients on labor law compliance related to workforce reductions and layoffs; researched and drafted supporting memoranda and termination agreements.",
        "Conducted legal research, drafted and proofread legal documents on transactional matters and employment law involving both British and Chinese companies pursuing mergers or investments in China.",
        "Performed due diligence for Chinese companies in Merger and Acquisition transaction."
      ]
    },
    {
      company: "Zhong Lun Law Firm",
      location: "Beijing, China",
      title: "Intern",
      date: "Mar 2022 to Jul 2022",
      responsibilities: [
        "Organized and carried out online and offline IPO third-party due diligence, including legal research, drafting reports, and verifying company information such as directors, supervisors, and affiliated companies.",
        "Reviewed 200+ subcontracting labor contracts for compliance with local labor law."
      ]
    }
  ],
  additional: {
    barAdmissions: ["Admitted to the California Bar (February 2026)", "Admitted to the PRC Bar (April 2022)"],
    languages: ["Mandarin (Native)", "English (Fluent)", "Spanish (Proficient)"],
    workAuth: "Authorized to work in the United States without employer visa sponsorship"
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-serif font-bold text-xl text-slate-900 tracking-tight">LW.</div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-indigo-900 transition-colors">About</a>
            <a href="#experience" className="hover:text-indigo-900 transition-colors">Experience</a>
            <a href="#education" className="hover:text-indigo-900 transition-colors">Education</a>
            <a href="#skills" className="hover:text-indigo-900 transition-colors">Skills</a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12 md:py-20 space-y-24">
        {/* Hero Section */}
        <section id="about" className="pt-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight">
              {data.name}
            </h1>
            <h2 className="text-xl md:text-2xl text-slate-600 font-light mb-8">
              Legal Professional specializing in cross-border investments, M&A, and regulatory compliance.
            </h2>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-10 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-600" />
                <a href={`mailto:${data.contact.email}`} className="hover:text-indigo-900 transition-colors">{data.contact.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-600" />
                <span>{data.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <span>{data.contact.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-indigo-600" />
                <a href={data.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-900 transition-colors">LinkedIn</a>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed text-lg">
              {data.summary}
            </p>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-10">
              <Briefcase className="w-6 h-6 text-indigo-700" />
              <h3 className="font-serif text-3xl font-bold text-slate-900">Experience</h3>
            </div>

            <div className="space-y-12">
              {data.experience.map((exp, index) => (
                <div key={index} className="relative">
                  <div className="md:grid md:grid-cols-4 md:gap-8 items-baseline">
                    <div className="md:col-span-1 mb-2 md:mb-0 text-slate-500 text-sm font-medium uppercase tracking-wider">
                      {exp.date}
                    </div>
                    <div className="md:col-span-3">
                      <h4 className="text-xl font-semibold text-slate-900">{exp.title}</h4>
                      <div className="text-indigo-700 font-medium mb-4">{exp.company} <span className="text-slate-400 font-normal">| {exp.location}</span></div>
                      <ul className="space-y-3">
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-slate-600 leading-relaxed">
                            <ChevronRight className="w-5 h-5 text-indigo-300 shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Education Section */}
        <section id="education">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-10">
              <GraduationCap className="w-6 h-6 text-indigo-700" />
              <h3 className="font-serif text-3xl font-bold text-slate-900">Education</h3>
            </div>

            <div className="space-y-8">
              {data.education.map((edu, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                    <div>
                      <h4 className="text-xl font-semibold text-slate-900">{edu.school}</h4>
                      <div className="text-indigo-700 font-medium">{edu.degree}</div>
                    </div>
                    <div className="text-slate-500 text-sm font-medium whitespace-nowrap bg-slate-50 px-3 py-1 rounded-full w-fit">
                      {edu.date}
                    </div>
                  </div>
                  {edu.details.length > 0 && (
                    <ul className="space-y-2 mt-4">
                      {edu.details.map((detail, idx) => (
                        <li key={idx} className="text-slate-600 text-sm leading-relaxed">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Skills & Additional Info */}
        <section id="skills">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-10">
              <Award className="w-6 h-6 text-indigo-700" />
              <h3 className="font-serif text-3xl font-bold text-slate-900">Additional Information</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <ShieldCheck className="w-5 h-5 text-indigo-600" />
                  <h4 className="font-semibold text-slate-900">Bar Admissions</h4>
                </div>
                <ul className="space-y-2">
                  {data.additional.barAdmissions.map((bar, idx) => (
                    <li key={idx} className="text-slate-600 text-sm">{bar}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-5 h-5 text-indigo-600" />
                  <h4 className="font-semibold text-slate-900">Languages</h4>
                </div>
                <ul className="space-y-2">
                  {data.additional.languages.map((lang, idx) => (
                    <li key={idx} className="text-slate-600 text-sm">{lang}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <Briefcase className="w-5 h-5 text-indigo-600" />
                  <h4 className="font-semibold text-slate-900">Work Authorization</h4>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {data.additional.workAuth}
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-center">
        <div className="max-w-5xl mx-auto px-6">
          <p className="mb-4">© {new Date().getFullYear()} {data.name}. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <a href={`mailto:${data.contact.email}`} className="hover:text-white transition-colors">Email</a>
            <a href={data.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
