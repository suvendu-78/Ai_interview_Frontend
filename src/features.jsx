// const Features = () => {
//   return (
//     <>
//       <h1>features</h1>
//     </>
//   );
// };
// export default Features;

import {
  Video,
  MessageSquare,
  BriefcaseBusiness,
  TrendingUp,
  Mic,
  Clock3,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Video,
      title: "AI Mock Interviews",
      description:
        "Practice with an intelligent AI interviewer anytime, anywhere.",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: TrendingUp,
      title: "Detailed Feedback",
      description:
        "Get personalized feedback on your answers and communication.",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: BriefcaseBusiness,
      title: "Role-Based Questions",
      description:
        "Prepare for coding, HR and other roles with relevant questions.",
      color: "bg-orange-100 text-orange-600",
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics",
      description: "Track your progress with clear reports and insights.",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: Mic,
      title: "Speech Analysis",
      description: "Improve your speaking skills with AI-powered analysis.",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: Clock3,
      title: "Flexible Practice",
      description: "Practice at your own pace, anytime you want.",
      color: "bg-green-100 text-green-600",
    },
  ];

  const benefits = [
    "Realistic interview experience",
    "Instant performance insights",
    "Personalized learning path",
    "Improve your confidence",
    "Practice technical and HR questions",
  ];

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Why MockInterview?
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Smart Features for Your{" "}
              <span className="text-blue-600">Interview Success</span>
            </h1>

            <p className="text-gray-600 text-base md:text-lg leading-8 mt-6 max-w-lg">
              Practice, improve and build confidence with our AI-powered mock
              interview platform. Get ready to face your next interview with
              confidence.
            </p>

            <a
              href="/get-started"
              className="inline-flex items-center gap-3 mt-7 bg-blue-600 text-white px-6 py-3.5 rounded-full font-semibold hover:bg-blue-700 transition"
            >
              Start Practicing
              <ArrowRight size={19} />
            </a>
          </div>

          <div className="relative">
            <div className="absolute -top-8 -right-8 w-48 h-48 bg-blue-100 rounded-full blur-3xl opacity-70"></div>

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1100&q=85"
              alt="Candidate preparing for an online interview"
              className="relative w-full h-[300px] md:h-[390px] object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold mb-3">Our Features</p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Tools Designed for Your Growth
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Everything you need to prepare for interviews, improve your skills
              and move closer to your career goals.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group flex items-center gap-5 border border-gray-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition duration-300"
                >
                  <div
                    className={`${feature.color} w-14 h-14 shrink-0 rounded-full flex items-center justify-center`}
                  >
                    <Icon size={25} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-2">
                      {feature.title}
                    </h3>

                    <p className="text-gray-500 text-sm leading-6">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-20 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=85"
              alt="Workspace with laptop and study materials"
              className="w-full h-[300px] md:h-[420px] object-cover rounded-2xl shadow-md"
            />
          </div>

          <div>
            <span className="text-blue-600 font-semibold text-sm">
              Why Choose MockInterview?
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 leading-tight">
              Be Job Ready with{" "}
              <span className="text-blue-600">Confidence</span>
            </h2>

            <p className="text-gray-600 leading-7 mt-5">
              Preparing for an interview is more than just knowing the answers.
              Our platform helps you prepare better, perform stronger and
              improve your interview skills through regular practice.
            </p>

            <div className="space-y-4 mt-7">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-blue-600 shrink-0" />

                  <span className="text-gray-700 text-sm md:text-base">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="/how-it-works"
              className="inline-flex items-center gap-3 mt-8 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Learn More
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85"
            alt="Modern workspace"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gray-950/75"></div>

          <div className="relative z-10 px-7 py-14 md:px-14 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Start Your Mock Interview Today
              </h2>

              <p className="text-gray-200 mt-4">
                Take the first step towards your dream career.
              </p>
            </div>

            <a
              href="/get-started"
              className="inline-flex items-center gap-3 bg-white text-blue-700 px-7 py-4 rounded-full font-semibold hover:bg-blue-50 transition whitespace-nowrap"
            >
              Get Started Free
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Features;
