"use client";
import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-64 bg-[#00418d]" : "w-24 bg-[#c3dfff]"
    }`;

  const blogPosts = [
    {
      img: "/images/blogpage/1.png",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters in 2025",
      downloadHref: "/downloads/skillkwiz-sample-upskilling-guide.pdf",
      downloadName: "skillkwiz-sample-upskilling-guide.pdf",
    },
    {
      img: "/images/blogpage/2.png",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
      downloadHref: "/downloads/skillkwiz-sample-gamification-brief.pdf",
      downloadName: "skillkwiz-sample-gamification-brief.pdf",
    },
    {
      img: "/images/blogpage/3.png",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
      downloadHref: "/downloads/skillkwiz-sample-soft-vs-hard-skills.pdf",
      downloadName: "skillkwiz-sample-soft-vs-hard-skills.pdf",
    },
  ];

  const knowledgeArticles = [
    {
      img: "/images/blogpage/6.png",
      alt: "Online learning",
      tag: "Trends to Watch in 2025",
      title: "The Future of Online Learning",
    },
    {
      img: "/images/blogpage/7.png",
      alt: "Career skills",
      tag: "Trends to Watch in 2025",
      title: "5 Essential Skills to Boost Your Career in 2025",
    },
    {
      img: "/images/blogpage/8.png",
      alt: "Gamification",
      tag: "Trends to Watch in 2025",
      title: "How Gamification Enhances Learning & Engagement",
    },
    {
      img: "/images/blogpage/1.png",
      alt: "Continuous upskilling",
      tag: "Workplace Growth",
      title: "Building Future-Ready Teams Through Skill Validation",
    },
    {
      img: "/images/blogpage/4.png",
      alt: "Microlearning",
      tag: "Trends to Watch in 2025",
      title: "The Power of Microlearning",
    },
    {
      img: "/images/blogpage/2.png",
      alt: "Learning revolution",
      tag: "Trends to Watch in 2025",
      title: "Revolutionizing the Way We Learn",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="w-full bg-white py-10 pt-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-center mb-3">
              Mastering Knowledge &amp; Growth
            </h1>
            <p className="text-center max-w-3xl mx-auto mb-6 text-slate-700">
              In a world of constant change, continuous learning is the key to
              success.
            </p>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mb-8">
              {blogPosts.map((_, index) => (
                <div key={index} className={indicatorClasses(index)} />
              ))}
            </div>

            {/* Featured Blog Posts (Blue resource download links) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post, index) => (
                <a
                  key={post.downloadName}
                  href={post.downloadHref}
                  download={post.downloadName}
                  className="flex flex-col justify-between group cursor-pointer p-3 rounded-xl border border-slate-100 hover:shadow-md transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div>
                    <div className="relative aspect-[16/10] mb-4 overflow-hidden rounded-lg">
                      <Image
                        src={post.img}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <h2 className="text-lg font-bold mb-2">{post.title}</h2>
                  </div>
                  <p className="text-sm text-[#00418d] font-medium inline-flex items-center gap-1.5 group-hover:underline">
                    <span>{post.subtitle}</span>
                    <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="sr-only">(Download sample PDF)</span>
                  </p>
                </a>
              ))}
            </div>
          </div>

          {/* Secondary Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Blog Post 4 */}
            <a
              href="/downloads/skillkwiz-sample-career-learning-guide.pdf"
              download="skillkwiz-sample-career-learning-guide.pdf"
              className="flex flex-col justify-between h-full group cursor-pointer p-3 rounded-xl border border-slate-100 hover:shadow-md transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
            >
              <div>
                <div className="relative aspect-[16/9] mb-4 overflow-hidden rounded-lg">
                  <Image
                    src="/images/blogpage/4.png"
                    alt="Tech skills"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-[#00418d] transition-colors">
                  Top 10 Tech Skills That Can Land You a High-Paying Job
                </h3>
              </div>
              <p className="text-sm text-[#00418d] font-medium inline-flex items-center gap-1.5 group-hover:underline">
                <span>Why Tech Skills Are Essential in 2025</span>
                <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </p>
            </a>

            {/* Blog Post 5 */}
            <a
              href="/downloads/skillkwiz-sample-career-learning-guide.pdf"
              download="skillkwiz-sample-career-learning-guide.pdf"
              className="flex flex-col justify-between h-full group cursor-pointer p-3 rounded-xl border border-slate-100 hover:shadow-md transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
            >
              <div>
                <div className="relative aspect-[16/9] mb-4 overflow-hidden rounded-lg">
                  <Image
                    src="/images/blogpage/5.png"
                    alt="Learning motivation"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-[#00418d] transition-colors">
                  How to Stay Motivated While Learning New Skills
                </h3>
              </div>
              <p className="text-sm text-[#00418d] font-medium inline-flex items-center gap-1.5 group-hover:underline">
                <span>Why Motivation Is Key to Skill Development</span>
                <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </p>
            </a>
          </div>

          {/* Knowledge Articles */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">
              Mastering Knowledge &amp; Growth
            </h2>
            <p className="max-w-4xl mb-8 text-slate-700">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and stay inspired with insights that empower you to
              achieve more in both your personal and professional journey.
            </p>

            {/* Knowledge Articles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {knowledgeArticles.map((article, index) => (
                <a
                  key={`${article.title}-${index}`}
                  href="/downloads/skillkwiz-sample-career-learning-guide.pdf"
                  download="skillkwiz-sample-career-learning-guide.pdf"
                  className="flex items-center gap-4 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
                >
                  <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded">
                    <Image
                      src={article.img}
                      alt={article.alt}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-[#00418d] font-medium mb-1 inline-flex items-center gap-1 group-hover:underline">
                      <span>{article.tag}</span>
                      <Download className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </p>
                    <h3 className="text-lg font-bold group-hover:text-[#00418d] transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
