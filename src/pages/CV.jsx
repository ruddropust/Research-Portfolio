import React from 'react';
import { cvData, profileData, publicationsData } from '../data/mockData';
import SEO from '../components/SEO';
import { Download, Printer, GraduationCap, Briefcase, Award, FileText } from 'lucide-react';

export default function CV() {
  const { education, experience, awards, certifications, professional_experience } = cvData;
  const { name, email, socialLinks, title, affiliation } = profileData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <SEO title="Academic CV" description="Academic Curriculum Vitae displaying education, research work, publications, awards, and certifications." />
      
      <div className="max-w-4xl mx-auto px-4 py-12 text-left print:p-0 print:bg-white print:text-black">
        {/* CV Actions - Hidden during Print */}
        <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4 mb-8 print:hidden">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold font-serif text-slate-950 dark:text-white">
              Curriculum Vitae
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              My academic record, research experience, and accomplishments.
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-300 dark:border-slate-800 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Printer className="h-4 w-4" /> Print PDF
            </button>
            <a
              href="#download-cv"
              onClick={(e) => {
                e.preventDefault();
                alert("Simulating CV download. You can also print this page as a PDF using the 'Print PDF' button!");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-primary-700 hover:bg-primary-850 dark:bg-secondary-600 dark:hover:bg-secondary-750 text-white transition-colors"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
          </div>
        </div>

        {/* Printable CV Document Wrapper */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 sm:p-12 shadow-sm print:shadow-none print:border-none print:p-0 dark:print:bg-white dark:print:text-black transition-colors">
          
          {/* Header Info */}
          <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-6 mb-8 print:text-black dark:print:border-slate-200">
            <h2 className="text-3xl font-bold font-serif text-slate-950 dark:text-white print:text-black">
              {name}
            </h2>
            <p className="text-md text-slate-700 dark:text-slate-300 mt-1 font-medium print:text-slate-800">
              {title}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 print:text-slate-600">
              {affiliation}
            </p>
            
            {/* Contacts & Profiles in CV */}
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 mt-4 text-xs font-mono text-slate-600 dark:text-slate-400 print:text-slate-700">
              <span>Email: <a href={`mailto:${email}`} className="hover:underline">{email}</a></span>
              <span>•</span>
              <span>ORCID: <a href={socialLinks.orcid} target="_blank" rel="noopener noreferrer" className="hover:underline">0009-0005-2087-8309</a></span>
              <span>•</span>
              <span>Scholar: <a href={socialLinks.scholar} target="_blank" rel="noopener noreferrer" className="hover:underline">Google Scholar</a></span>
              <span>•</span>
              <span>GitHub: <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:underline">ruddropust</a></span>
            </div>
          </div>

          {/* Education Section */}
          <section className="mb-8">
            <div className="flex items-center gap-2 border-b border-slate-250 dark:border-slate-800 pb-2 mb-4 dark:print:border-slate-200">
              <GraduationCap className="h-5 w-5 text-primary-700 dark:text-secondary-400 print:text-slate-800" />
              <h3 className="text-lg font-bold text-slate-950 dark:text-white uppercase tracking-wider print:text-black">
                Education
              </h3>
            </div>
            
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-900 dark:text-white print:text-black">
                      {edu.degree}
                    </h4>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 print:text-slate-600">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-primary-750 dark:text-secondary-400 font-semibold mt-0.5 print:text-slate-800">
                    {edu.institution}
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-350 list-disc list-outside pl-4 print:text-slate-700">
                    {edu.details.map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          {/* Professional Experience Section */}
          <section className="mb-8">
            <div className="flex items-center gap-2 border-b border-slate-250 dark:border-slate-800 pb-2 mb-4 dark:print:border-slate-200">
              <Briefcase className="h-5 w-5 text-primary-700 dark:text-secondary-400 print:text-slate-800" />
              <h3 className="text-lg font-bold text-slate-950 dark:text-white uppercase tracking-wider print:text-black">
                Professional Experience
              </h3>
            </div>
            <div className="space-y-6">
              {professional_experience.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-900 dark:text-white print:text-black">
                      {exp.role}
                    </h4>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 print:text-slate-600">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-primary-750 dark:text-secondary-400 mt-0.5 print:text-slate-800">
                    {exp.lab}
                  </p>
                  {exp.supervisor && (
                    <p className="text-xs italic text-slate-450 dark:text-slate-405 mt-0.5 print:text-slate-600">
                      {exp.supervisor}
                    </p>
                  )}
                  <ul className="mt-2.5 space-y-1 text-xs text-slate-600 dark:text-slate-350 list-disc list-outside pl-4 print:text-slate-700">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Research Experience Section */}
          <section className="mb-8">
            <div className="flex items-center gap-2 border-b border-slate-250 dark:border-slate-800 pb-2 mb-4 dark:print:border-slate-200">
              <Briefcase className="h-5 w-5 text-primary-700 dark:text-secondary-400 print:text-slate-800" />
              <h3 className="text-lg font-bold text-slate-950 dark:text-white uppercase tracking-wider print:text-black">
                Research Experience
              </h3>
            </div>
            
            <div className="space-y-6">
              {experience.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-900 dark:text-white print:text-black">
                      {exp.role}
                    </h4>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 print:text-slate-600">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-primary-750 dark:text-secondary-400 mt-0.5 print:text-slate-800">
                    {exp.lab}
                  </p>
                  {exp.supervisor && (
                    <p className="text-xs italic text-slate-450 dark:text-slate-405 mt-0.5 print:text-slate-600">
                      {exp.supervisor}
                    </p>
                  )}
                  <ul className="mt-2.5 space-y-1 text-xs text-slate-600 dark:text-slate-350 list-disc list-outside pl-4 print:text-slate-700">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Publications Section */}
          <section className="mb-8">
            <div className="flex items-center gap-2 border-b border-slate-250 dark:border-slate-800 pb-2 mb-4 dark:print:border-slate-200">
              <FileText className="h-5 w-5 text-primary-700 dark:text-secondary-400 print:text-slate-800" />
              <h3 className="text-lg font-bold text-slate-950 dark:text-white uppercase tracking-wider print:text-black">
                Publications
              </h3>
            </div>
            
            <ol className="list-decimal pl-5 space-y-4 text-xs text-slate-700 dark:text-slate-300 print:text-slate-800">
              {publicationsData.map((pub) => (
                <li key={pub.id} className="pl-1">
                  <span className="font-semibold">{pub.authors}</span>. 
                  "{pub.title}." 
                  <span className="italic"> {pub.venue}</span>, {pub.year}. 
                  {pub.doi && <span className="font-mono text-[10px] text-slate-400 print:text-slate-500 block mt-0.5">DOI: {pub.doi}</span>}
                </li>
              ))}
            </ol>
          </section>

          {/* Awards Section */}
          <section className="mb-8">
            <div className="flex items-center gap-2 border-b border-slate-250 dark:border-slate-800 pb-2 mb-4 dark:print:border-slate-200">
              <Award className="h-5 w-5 text-primary-700 dark:text-secondary-400 print:text-slate-800" />
              <h3 className="text-lg font-bold text-slate-950 dark:text-white uppercase tracking-wider print:text-black">
                Honors & Awards
              </h3>
            </div>
            
            <div className="space-y-4">
              {awards.map((award, idx) => (
                <div key={idx} className="flex justify-between items-start text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white print:text-black">
                      {award.title}
                    </h4>
                    <p className="text-slate-500 dark:text-slate-400 mt-0.5 print:text-slate-600">
                      {award.issuer} — <span className="italic">{award.description}</span>
                    </p>
                  </div>
                  <span className="font-mono text-slate-400 dark:text-slate-405 print:text-slate-600">
                    {award.year}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications Section */}
          <section>
            <div className="flex items-center gap-2 border-b border-slate-250 dark:border-slate-800 pb-2 mb-4 dark:print:border-slate-200">
              <FileText className="h-5 w-5 text-primary-700 dark:text-secondary-400 print:text-slate-800" />
              <h3 className="text-lg font-bold text-slate-950 dark:text-white uppercase tracking-wider print:text-black">
                Certifications
              </h3>
            </div>
            
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div key={idx} className="flex justify-between items-start text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white print:text-black">
                      {cert.name}
                    </h4>
                    <p className="text-slate-500 dark:text-slate-400 mt-0.5 print:text-slate-600">
                      {cert.issuer} {cert.credentialId && `(Credential ID: ${cert.credentialId})`}
                    </p>
                  </div>
                  <span className="font-mono text-slate-400 dark:text-slate-405 print:text-slate-600">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
