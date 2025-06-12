import Link from "next/link"
import Image from "next/image"

export default function BlogPage() {
  // Sample blog posts data with better images
  const blogPosts = [
    {
      id: 1,
      title: "How AI is Transforming Academic Research",
      excerpt:
        "Discover how artificial intelligence tools are revolutionizing the way researchers analyze and write academic papers, from automated literature reviews to intelligent writing assistance.",
      date: "June 10, 2025",
      author: "Dr. Sarah Johnson",
      category: "AI in Research",
      image: "/images/blog/ai-research.png",
      slug: "how-ai-transforms-research",
      readTime: "8 min read",
    },
    {
      id: 2,
      title: "Top 10 Tips for Getting Published in High-Impact Journals",
      excerpt:
        "Learn the strategies that successful researchers use to get their papers accepted in prestigious academic journals. From manuscript preparation to reviewer responses.",
      date: "June 5, 2025",
      author: "Prof. Michael Chen",
      category: "Publication Tips",
      image: "/images/blog/journal-tips.png",
      slug: "top-tips-high-impact-journals",
      readTime: "12 min read",
    },
    {
      id: 3,
      title: "Understanding Journal Impact Factors: A Comprehensive Guide",
      excerpt:
        "Everything you need to know about journal impact factors, citation metrics, and how they affect your academic career and research visibility.",
      date: "May 28, 2025",
      author: "Dr. Emily Rodriguez",
      category: "Academic Metrics",
      image: "/images/blog/impact-factors.png",
      slug: "understanding-impact-factors",
      readTime: "10 min read",
    },
    {
      id: 4,
      title: "The Future of Peer Review in Scientific Publishing",
      excerpt:
        "Exploring how peer review processes are evolving with new technologies, open peer review models, and what changes we can expect in the coming years.",
      date: "May 20, 2025",
      author: "Prof. David Williams",
      category: "Publishing Trends",
      image: "/images/blog/peer-review.png",
      slug: "future-peer-review",
      readTime: "15 min read",
    },
    {
      id: 5,
      title: "How to Structure Your Research Paper for Maximum Impact",
      excerpt:
        "A step-by-step guide to organizing your research paper to engage readers, improve clarity, and increase citations through effective storytelling.",
      date: "May 15, 2025",
      author: "Dr. Lisa Thompson",
      category: "Writing Tips",
      image: "/images/blog/paper-structure.png",
      slug: "structure-research-paper",
      readTime: "11 min read",
    },
    {
      id: 6,
      title: "Navigating Open Access Publishing: Costs, Benefits, and Strategies",
      excerpt:
        "A comprehensive overview of open access publishing models, funding options, and how to choose the right approach for maximizing your research impact.",
      date: "May 8, 2025",
      author: "Prof. Robert Garcia",
      category: "Open Access",
      image: "/images/blog/open-access.png",
      slug: "open-access-publishing",
      readTime: "13 min read",
    },
    {
      id: 7,
      title: "Research Methodology Best Practices for 2025",
      excerpt:
        "Stay updated with the latest research methodology trends, from mixed-methods approaches to digital data collection techniques.",
      date: "April 30, 2025",
      author: "Dr. Amanda Foster",
      category: "Research Methods",
      image: "/images/blog/research-methodology.png",
      slug: "research-methodology-2025",
      readTime: "14 min read",
    },
    {
      id: 8,
      title: "Academic Writing in the Digital Age",
      excerpt:
        "How digital tools and collaborative platforms are changing the way we write, edit, and publish academic research.",
      date: "April 22, 2025",
      author: "Prof. James Mitchell",
      category: "Digital Tools",
      image: "/images/blog/academic-writing.png",
      slug: "academic-writing-digital-age",
      readTime: "9 min read",
    },
    {
      id: 9,
      title: "Data Analysis Techniques for Modern Researchers",
      excerpt:
        "Explore advanced statistical methods and visualization techniques that are becoming essential for contemporary research.",
      date: "April 15, 2025",
      author: "Dr. Maria Santos",
      category: "Data Science",
      image: "/images/blog/data-analysis.png",
      slug: "data-analysis-techniques",
      readTime: "16 min read",
    },
  ]

  const featuredPost = blogPosts[0]
  const regularPosts = blogPosts.slice(1)

  return (
    <div className="container mx-auto px-4 py-16 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          RECHK Blog
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Insights, tips, and resources to help you excel in academic research and publishing
        </p>
      </div>

      {/* Featured Post */}
      <div className="mb-20">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-3xl overflow-hidden shadow-xl border border-blue-100 dark:border-blue-800">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="relative h-80 lg:h-full">
              <Image
                src={featuredPost.image || "/placeholder.svg"}
                alt={featuredPost.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-4 left-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">Featured</span>
              </div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded-full">
                  {featuredPost.category}
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-sm">{featuredPost.readTime}</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight text-slate-800 dark:text-slate-100">
                {featuredPost.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6 text-lg leading-relaxed">{featuredPost.excerpt}</p>
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold mr-4">
                  {featuredPost.author.split(" ")[0][0]}
                  {featuredPost.author.split(" ")[1][0]}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">{featuredPost.author}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{featuredPost.date}</p>
                </div>
              </div>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 inline-block text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Read Full Article
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Categories Filter */}
      <div className="mb-12">
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            "All",
            "AI in Research",
            "Publication Tips",
            "Academic Metrics",
            "Writing Tips",
            "Open Access",
            "Research Methods",
          ].map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full border border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900 transition-all duration-300 text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {regularPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700 group hover:-translate-y-2"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-blue-600 dark:text-blue-400 font-semibold text-xs bg-blue-50 dark:bg-blue-900 px-2 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-xs">{post.readTime}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 text-slate-800 dark:text-slate-100">
                {post.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold text-xs mr-3">
                    {post.author.split(" ")[0][0]}
                    {post.author.split(" ")[1][0]}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{post.author}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{post.date}</p>
                  </div>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-semibold flex items-center group-hover:translate-x-1 transition-transform"
                >
                  Read More →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter Signup */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 rounded-3xl p-8 md:p-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-4">Stay Ahead in Research</h2>
          <p className="text-blue-100 dark:text-blue-200 mb-8 text-lg">
            Join thousands of researchers who get our weekly insights on academic publishing, AI tools, and research
            trends.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-slate-800 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 bg-white dark:bg-slate-800"
              required
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-blue-200 dark:text-blue-300 mt-6">
            ✨ Free forever • 📧 Weekly insights • 🚫 No spam • 🔒 Privacy protected
          </p>
        </div>
      </div>
    </div>
  )
}
