import Link from "next/link"
import Image from "next/image"
import { BookOpen, Clock, Star, Tag, ChevronRight, Play, Users, Award } from "lucide-react"

export default function TutorialsPage() {
  // Enhanced tutorials data with better images and details
  const tutorials = [
    {
      id: 1,
      title: "Getting Started with RECHK",
      description:
        "Learn how to upload your first paper and get a comprehensive analysis in minutes. Perfect for beginners who want to understand the basics.",
      duration: "10 min",
      level: "Beginner",
      category: "Getting Started",
      image: "/images/tutorials/getting-started.png",
      slug: "getting-started",
      students: 2847,
      rating: 4.9,
    },
    {
      id: 2,
      title: "Understanding Your Analysis Results",
      description:
        "A detailed guide to interpreting the metrics, scores, and suggestions in your paper analysis. Learn what each metric means for your research.",
      duration: "15 min",
      level: "Intermediate",
      category: "Analysis",
      image: "/images/tutorials/understanding-results.png",
      slug: "understanding-results",
      students: 1923,
      rating: 4.8,
    },
    {
      id: 3,
      title: "Advanced Citation Analysis",
      description:
        "Master our advanced citation tools to improve your paper's references, find missing citations, and enhance academic credibility.",
      duration: "20 min",
      level: "Advanced",
      category: "Citations",
      image: "/images/tutorials/advanced-citations.png",
      slug: "advanced-citations",
      students: 1456,
      rating: 4.7,
    },
    {
      id: 4,
      title: "Improving Readability Scores",
      description:
        "Techniques to enhance the clarity and readability of your academic writing. Make your research accessible to a broader audience.",
      duration: "25 min",
      level: "Intermediate",
      category: "Writing",
      image: "/images/tutorials/improving-readability.png",
      slug: "improving-readability",
      students: 2134,
      rating: 4.9,
    },
    {
      id: 5,
      title: "Optimizing Figures and Tables",
      description:
        "Best practices for creating effective visual elements in your research papers. Learn design principles that enhance comprehension.",
      duration: "18 min",
      level: "Intermediate",
      category: "Visualization",
      image: "/images/tutorials/optimizing-visuals.png",
      slug: "optimizing-visuals",
      students: 1678,
      rating: 4.6,
    },
    {
      id: 6,
      title: "Journal-Specific Formatting",
      description:
        "How to use RECHK to format your paper according to specific journal requirements. Save hours of manual formatting work.",
      duration: "22 min",
      level: "Advanced",
      category: "Formatting",
      image: "/images/tutorials/journal-formatting.png",
      slug: "journal-formatting",
      students: 1289,
      rating: 4.8,
    },
  ]

  // Group tutorials by category
  const categories = [...new Set(tutorials.map((tutorial) => tutorial.category))]
  const tutorialsByCategory = categories.map((category) => ({
    category,
    items: tutorials.filter((tutorial) => tutorial.category === category),
  }))

  const featuredTutorial = tutorials[0]

  return (
    <div className="container mx-auto px-4 py-16 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Tutorials & Guides
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Master RECHK's research paper analysis tools with our comprehensive video tutorials and step-by-step guides
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-2xl p-6 text-center">
          <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-1">50+</h3>
          <p className="text-blue-700 dark:text-blue-300">Video Tutorials</p>
        </div>
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 rounded-2xl p-6 text-center">
          <Users className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100 mb-1">10,000+</h3>
          <p className="text-purple-700 dark:text-purple-300">Students Enrolled</p>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 rounded-2xl p-6 text-center">
          <Award className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-green-900 dark:text-green-100 mb-1">4.8/5</h3>
          <p className="text-green-700 dark:text-green-300">Average Rating</p>
        </div>
      </div>

      {/* Featured Tutorial */}
      <div className="mb-20">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-3xl overflow-hidden shadow-xl border border-blue-100 dark:border-blue-800">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="relative h-80 lg:h-full group">
              <Image
                src={featuredTutorial.image || "/placeholder.svg"}
                alt={featuredTutorial.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/90 rounded-full p-4">
                  <Play className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <div className="absolute top-4 left-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">Most Popular</span>
              </div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded-full">
                  {featuredTutorial.category}
                </span>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                  <Clock className="h-4 w-4 mr-1" />
                  {featuredTutorial.duration}
                </div>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                  <Star className="h-4 w-4 mr-1 text-yellow-500" />
                  {featuredTutorial.rating}
                </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight text-slate-800 dark:text-slate-100">
                {featuredTutorial.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6 text-lg leading-relaxed">
                {featuredTutorial.description}
              </p>
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                  <Users className="h-4 w-4 mr-2" />
                  {featuredTutorial.students.toLocaleString()} students
                </div>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                  <Tag className="h-4 w-4 mr-2" />
                  {featuredTutorial.level}
                </div>
              </div>
              <Link
                href={`/tutorials/${featuredTutorial.slug}`}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 inline-flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Play className="h-5 w-5 mr-2" />
                Start Tutorial
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Learning Path */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center text-slate-800 dark:text-slate-100">
          Recommended Learning Path
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          {["Beginner", "Intermediate", "Advanced"].map((level, index) => (
            <div key={level} className="flex items-center">
              <div
                className={`px-6 py-3 rounded-full font-semibold ${
                  level === "Beginner"
                    ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300"
                    : level === "Intermediate"
                      ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300"
                      : "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-300"
                }`}
              >
                {level}
              </div>
              {index < 2 && (
                <ChevronRight className="h-6 w-6 text-slate-400 dark:text-slate-500 mx-2 hidden md:block" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tutorials by Category */}
      {tutorialsByCategory.map((categoryGroup) => (
        <div key={categoryGroup.category} className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">{categoryGroup.category}</h2>
            <Link
              href={`/tutorials/category/${categoryGroup.category.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center font-semibold"
            >
              View All <ChevronRight className="h-5 w-5 ml-1" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryGroup.items.map((tutorial) => (
              <Link
                key={tutorial.id}
                href={`/tutorials/${tutorial.slug}`}
                className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700 group hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={tutorial.image || "/placeholder.svg"}
                    alt={tutorial.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 rounded-full p-3">
                      <Play className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        tutorial.level === "Beginner"
                          ? "bg-green-500 text-white"
                          : tutorial.level === "Intermediate"
                            ? "bg-yellow-500 text-white"
                            : "bg-red-500 text-white"
                      }`}
                    >
                      {tutorial.level}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center text-xs text-slate-600 dark:text-slate-300">
                        <Clock className="h-3 w-3 mr-1" />
                        {tutorial.duration}
                      </div>
                      <div className="flex items-center text-xs text-slate-600 dark:text-slate-300">
                        <Star className="h-3 w-3 mr-1 text-yellow-500" />
                        {tutorial.rating}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 text-slate-800 dark:text-slate-100">
                    {tutorial.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {tutorial.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                      <Users className="h-3 w-3 mr-1" />
                      {tutorial.students.toLocaleString()} students
                    </div>
                    <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                      Watch Now →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}

      {/* Help Section */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 rounded-3xl p-8 md:p-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 opacity-50"></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <BookOpen className="h-16 w-16 text-blue-400 mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-white mb-4">Need Personalized Help?</h2>
          <p className="text-blue-100 dark:text-blue-200 mb-8 text-lg">
            Can't find what you're looking for? Our expert team is here to help you succeed with your research.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/resources"
              className="bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center"
            >
              Browse Resources
            </Link>
            <Link
              href="mailto:support@rechk.com"
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
