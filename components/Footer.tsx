import React from "react";
import { Link, useLocation } from "react-router-dom";

/* ================= TYPES ================= */
interface FooterProps {
  exams?: any[];
  colleges?: any[];
  hideNewsletterOnMobile?: boolean;
}

const toSeoSlug = (value: string = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

const getExamPath = (exam: any) => {
  const examSlug =
    toSeoSlug(exam?.name || "") + (exam?.year ? `-${exam.year}` : "");

  return examSlug ? `/exams/${examSlug}` : "/exams";
};

const getCollegePath = (college: any) => {
  const collegeId = college?.id ? String(college.id).trim() : "";
  const nameSlug = toSeoSlug(college?.name || "");

  if (collegeId && nameSlug) {
    return `/university/${collegeId}-${nameSlug}`;
  }

  if (collegeId) {
    return `/university/${collegeId}`;
  }

  return "/colleges";
};

/* ================= FOOTER ================= */
const Footer: React.FC<FooterProps> = ({
  exams = [],
  colleges = [],
  hideNewsletterOnMobile = false,
}) => {
  const location = useLocation();
  /* âœ… NORMALIZE DATA (CRITICAL FIX) */
  const examList = Array.isArray(exams) ? exams : [];
  const collegeList = Array.isArray(colleges) ? colleges : [];

  return (
    <>
      <div className="bg-slate-100 px-4 py-16">
        <footer className="bg-white border-t border-slate-200 pt-32  rounded-4xl">
          <div className="max-w-7xl mx-auto px-6 pb-8 rounded-4xl">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-10 gap-y-6">
              {/* BRAND */}
              <div className="col-span-2 space-y-4">
                <img src="/logos/StudyCups.png" alt="StudyCups" className="h-10" />

                <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
                  Empowering students to discover the right colleges, courses,
                  exams, and career paths with confidence.
                </p>

                <div className="space-y-1 text-sm">
                  <Link to="/coming-soon" className="block text-blue-600 hover:underline">
                    About StudyCups
                  </Link>
                  <Link to="/free-counselling" className="block text-blue-600 hover:underline">
                    Contact Us
                  </Link>
                  <a
                    href="https://www.termsfeed.com/live/417bdd06-e677-4181-b70f-efa4edb0e654"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-blue-600 hover:underline"
                  >
                    Terms & Conditions
                  </a>
                  <a
                    href="https://www.termsfeed.com/live/417bdd06-e677-4181-b70f-efa4edb0e654"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-blue-600 hover:underline"
                  >
                    Privacy Policy
                  </a>
                  <Link to="/coming-soon" className="block text-blue-600 hover:underline">
                    Disclaimer
                  </Link>
                </div>
              </div>

              {/* EXPLORE EXAMS */}
              <div>
                <h4 className="text-sm font-semibold mb-3">Explore Exams</h4>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  {examList.slice(0, 6).map((exam) => (
                    <li key={exam.id ?? exam._id ?? exam.name}>
                      <Link to={getExamPath(exam)} className="hover:text-blue-600">
                        {exam.name}
                      </Link>
                    </li>
                  ))}

                  {examList.length === 0 && (
                    <li className="text-slate-400">Loading exam</li>
                  )}

                  <li>
                    <Link to="/exams" className="text-blue-600 font-medium">
                      View All Exams
                    </Link>
                  </li>
                </ul>
              </div>

              {/* TOP COLLEGES */}
              <div>
                <h4 className="text-sm font-semibold mb-3">Top Colleges</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  {collegeList.slice(0, 5).map((college) => (
                    <li key={college.id ?? college.name}>
                      <Link
                        to={getCollegePath(college)}
                        className="
                          block
                          leading-snug
                          break-words
                          whitespace-normal
                          hover:text-blue-600
                        "
                      >
                        {college.name}
                      </Link>
                    </li>
                  ))}

                  <li>
                    <Link to="/colleges" className="text-blue-600 font-medium">
                      View All Colleges
                    </Link>
                  </li>
                </ul>
              </div>

              {/* STUDY STREAMS */}
              <div>
                <h4 className="text-sm font-semibold mb-3">Study Streams</h4>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  {[
                    "Engineering",
                    "Management",
                    "Medical",
                    "Design",
                    "IT & Software",
                    "Law",
                  ].map((stream) => (
                    <li key={stream}>
                      <Link
                        to={`/courses?stream=${encodeURIComponent(stream)}`}
                        className="hover:text-blue-600"
                      >
                        {stream}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="border-t border-slate-200 py-4 text-sm rounded-4xl">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-2 text-slate-600">
              <p>&copy; 2026 StudyCups</p>
              <p>
                Regular Helpdesk: <strong>+91 8081269969</strong> | Online Helpdesk:{" "}
                <strong>0512-4061386</strong>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Footer;
