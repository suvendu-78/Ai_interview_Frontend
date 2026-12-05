import {
  FileUp,
  FileText,
  BrainCircuit,
  Mic,
  MessageSquareText,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  Upload,
  Play,
  BarChart3,
  Target,
} from "lucide-react";

const process = [
  {
    number: "01",
    icon: FileUp,
    title: "Upload your resume",
    description:
      "Start by uploading your existing resume. It gives the platform the information needed to make your interview preparation relevant to your experience and skills.",
    points: [
      "Upload your existing resume",
      "Provide information about your skills",
      "Get started with your preparation",
    ],
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Prepare your interview",
    description:
      "Your resume helps guide the interview preparation. Questions can focus on your technical knowledge, projects, experience and other relevant areas.",
    points: [
      "Resume-based interview preparation",
      "Questions related to your experience",
      "Relevant technical and general topics",
    ],
  },
  {
    number: "03",
    icon: Mic,
    title: "Take a mock interview",
    description:
      "Start your practice session and respond to the interview questions. Use this opportunity to improve how you communicate your knowledge and experience.",
    points: [
      "Practice answering questions",
      "Explain your projects and experience",
      "Improve your communication",
    ],
  },
  {
    number: "04",
    icon: ClipboardCheck,
    title: "Review your feedback",
    description:
      "After completing your interview, review the feedback provided by the platform. Understand your responses and identify areas where you can improve.",
    points: [
      "Review your interview responses",
      "Understand areas for improvement",
      "Identify your preparation gaps",
    ],
  },
];

const About = () => {
  return (
    <main
      className="bg-white text-slate-800 overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Page Introduction */}
      <section className="bg-[#f8faff]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-sm font-medium text-blue-600 mb-6">
                HOW IT WORKS
              </p>

              <h1 className="text-[36px] sm:text-[44px] lg:text-[50px] font-semibold leading-[1.18] tracking-[-1.5px] text-[#172033]">
                From resume to interview,
                <span className="text-blue-600"> here's how it works.</span>
              </h1>

              <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.8] mt-6 max-w-xl">
                Getting ready for an interview doesn't have to be complicated.
                Follow a simple process to practice your answers, understand
                your performance and prepare for your next opportunity.
              </p>

              <a
                href="/signup"
                className="inline-flex items-center gap-3 mt-8 bg-blue-600 text-white px-6 py-3.5 rounded-lg text-[15px] font-semibold hover:bg-blue-700 transition"
              >
                Get Started
                <ArrowRight size={18} />
              </a>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                alt="People working together in an office"
                className="w-full h-[320px] sm:h-[390px] lg:h-[430px] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
              THE PROCESS
            </p>

            <h2 className="text-[29px] sm:text-[35px] font-semibold tracking-[-0.8px] text-[#172033]">
              Four simple steps to get started
            </h2>

            <p className="text-[15px] text-slate-500 leading-7 mt-4">
              Each step helps you move closer to becoming more comfortable and
              prepared for your next interview.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="border border-slate-200 rounded-lg p-6 hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-center justify-between mb-7">
                    <span className="text-[25px] font-medium text-blue-600">
                      {item.number}
                    </span>

                    <div className="w-11 h-11 bg-blue-50 text-blue-600 flex items-center justify-center rounded-lg">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3 className="text-[17px] font-semibold text-[#172033]">
                    {item.title}
                  </h3>

                  <p className="text-[14px] text-slate-500 leading-[1.8] mt-3">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Steps */}
      <section className="bg-[#f8faff] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
              STEP BY STEP
            </p>

            <h2 className="text-[29px] sm:text-[35px] font-semibold tracking-[-0.8px] text-[#172033]">
              A closer look at the process
            </h2>

            <p className="text-[15px] text-slate-500 mt-4 leading-7">
              Here's what happens at each stage of your interview preparation.
            </p>
          </div>

          <div className="space-y-5">
            {process.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="bg-white border border-slate-200 rounded-lg p-7 sm:p-9"
                >
                  <div className="grid md:grid-cols-[100px_1fr] gap-6">
                    <div className="flex md:flex-col items-center md:items-start justify-between md:justify-start gap-4">
                      <span className="text-[30px] font-medium text-blue-600">
                        {item.number}
                      </span>

                      <div className="w-12 h-12 flex items-center justify-center bg-blue-50 text-blue-600 rounded-lg">
                        <Icon size={24} strokeWidth={1.8} />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-[21px] sm:text-[23px] font-semibold text-[#172033]">
                        {item.title}
                      </h3>

                      <p className="text-[15px] text-slate-500 leading-[1.9] mt-3 max-w-3xl">
                        {item.description}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mt-6">
                        {item.points.map((point) => (
                          <div
                            key={point}
                            className="flex items-center gap-2.5 text-[14px] text-slate-600"
                          >
                            <CheckCircle2
                              size={17}
                              className="text-emerald-600 shrink-0"
                            />
                            {point}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Practice */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1100&q=85"
                alt="Team collaborating during a work session"
                className="w-full h-[320px] sm:h-[400px] object-cover rounded-xl"
              />
            </div>

            <div>
              <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
                WHY PRACTICE MATTERS
              </p>

              <h2 className="text-[29px] sm:text-[35px] font-semibold leading-[1.25] tracking-[-0.8px] text-[#172033]">
                Confidence comes from preparation.
              </h2>

              <p className="text-[15px] text-slate-600 leading-[1.9] mt-5">
                An interview is an opportunity to demonstrate what you know.
                Practicing beforehand helps you organise your thoughts, explain
                your work clearly and become more comfortable answering
                questions.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex gap-3 items-start">
                  <CheckCircle2
                    size={19}
                    className="text-blue-600 mt-1 shrink-0"
                  />
                  <div>
                    <h3 className="text-[15px] font-semibold">
                      Express your ideas clearly
                    </h3>
                    <p className="text-[14px] text-slate-500 mt-1 leading-6">
                      Practice explaining your knowledge and experience.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <CheckCircle2
                    size={19}
                    className="text-blue-600 mt-1 shrink-0"
                  />
                  <div>
                    <h3 className="text-[15px] font-semibold">
                      Understand your strengths
                    </h3>
                    <p className="text-[14px] text-slate-500 mt-1 leading-6">
                      Identify what you already do well during interviews.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <CheckCircle2
                    size={19}
                    className="text-blue-600 mt-1 shrink-0"
                  />
                  <div>
                    <h3 className="text-[15px] font-semibold">
                      Improve with every practice session
                    </h3>
                    <p className="text-[14px] text-slate-500 mt-1 leading-6">
                      Use feedback to work on areas that need improvement.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#f8faff] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="border border-slate-200 bg-white rounded-xl px-7 py-12 sm:px-14 text-center">
            <h2 className="text-[27px] sm:text-[34px] font-semibold tracking-[-0.8px] text-[#172033]">
              Ready to prepare for your next interview?
            </h2>

            <p className="text-[15px] text-slate-500 mt-4 max-w-xl mx-auto leading-7">
              Take the first step towards better interview preparation. Start
              with your resume and practice at your own pace.
            </p>

            <a
              href="/signup"
              className="inline-flex items-center gap-3 bg-blue-600 text-white px-6 py-3.5 rounded-lg text-[15px] font-semibold mt-7 hover:bg-blue-700 transition"
            >
              Get Started
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
