import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-12 md:py-16 text-white relative overflow-hidden">
      {/* Main container with blue background in the middle and white sides */}
      <div className="absolute inset-0 flex">
        {/* Middle section with blue backgrounds */}
        <div className="w-full relative">
          {/* Top blue background */}
          <div className="absolute top-0 left-0 right-0 h-[40%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          </div>

          {/* Bottom blue background with globe */}
          <div className="absolute bottom-0 left-0 right-0 h-[40%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />

            {/* Globe animation on bottom background */}
            <div className="absolute inset-0 flex justify-center items-center opacity-60">
              <img
                src="/images/homepage/home_globe.gif"
                alt=""
                className="w-full max-w-2xl"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-10 md:mb-12 text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Card container: responsive stack on mobile, tilted fan on desktop */}
        <div className="flex flex-col md:block items-center gap-6 mb-10 md:mb-12 relative md:h-[420px] md:max-w-4xl md:mx-auto py-2">
          {/* Skill Library Card - Tilted Left (rotation on outer wrapper, hover lift on inner card) */}
          <div className="w-full max-w-xs md:w-64 md:absolute md:left-2 lg:left-8 md:top-6 md:-rotate-[14deg] lg:-rotate-[18deg] z-10 hover:z-30">
            <div className="bg-white rounded-lg p-6 text-black md:h-[340px] shadow-lg transition-transform duration-300 ease-out hover:-translate-y-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/homepage/books.gif"
                    alt=""
                    className="w-20 h-20 object-cover"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                Skill Library
              </h3>
              <p className="text-gray-700 text-center text-sm">
                Access our extensive library of skill assessments covering
                technical, professional, and soft skills for comprehensive
                candidate evaluation.
              </p>
            </div>
          </div>

          {/* Secure Testing Card - Center */}
          <div className="w-full max-w-xs md:w-64 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-0 z-20 hover:z-30">
            <div className="bg-white rounded-lg p-6 text-black md:h-[350px] shadow-lg transition-transform duration-300 ease-out hover:-translate-y-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/homepage/guard.gif"
                    alt=""
                    className="w-20 h-20 object-cover"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                Secure Testing
              </h3>
              <p className="text-gray-700 text-center text-sm">
                Our testing is done in secure content-aware environments.
                Candidates are authenticated through multiple identification
                layers including biometric verification such as facial
                recognition, security numbers, which are then periodically
                validated throughout the test.
              </p>
            </div>
          </div>

          {/* Flexible Pricing Card - Tilted Right (rotation on outer wrapper, hover lift on inner card) */}
          <div className="w-full max-w-xs md:w-64 md:absolute md:right-2 lg:right-8 md:top-6 md:rotate-[14deg] lg:rotate-[18deg] z-10 hover:z-30">
            <div className="bg-white rounded-lg p-6 text-black md:h-[340px] shadow-lg transition-transform duration-300 ease-out hover:-translate-y-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/homepage/dollar.gif"
                    alt=""
                    className="w-20 h-20 object-cover"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                Flexible Pricing
              </h3>
              <p className="text-gray-700 text-center text-sm">
                Our pricing model is designed to scale with your needs. Pay only
                for what you use with our credit-based system. Larger
                organizations can benefit from our Enterprise plan with unlimited
                testing and custom features.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-6 md:mt-8 relative z-20">
          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all motion-reduce:transition-none"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
