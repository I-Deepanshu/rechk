"use client"

import { useState } from "react"
import {
  BookOpen,
  FileText,
  Download,
  ExternalLink,
  AlertTriangle,
  Target,
  CheckCircle,
  TrendingDown,
  Star,
  Globe,
  Award,
  Database,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from "lucide-react"
import { FloatingElements3D } from "@/components/3d-floating-elements"

export default function Resources() {
  const [expandedMetric, setExpandedMetric] = useState<string | null>(null)
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)

  const toggleMetric = (id: string) => {
    if (expandedMetric === id) {
      setExpandedMetric(null)
    } else {
      setExpandedMetric(id)
    }
  }

  const toggleFaq = (id: string) => {
    if (expandedFaq === id) {
      setExpandedFaq(null)
    } else {
      setExpandedFaq(id)
    }
  }

  const guides = [
    {
      title: "Getting Started with RECHK",
      description: "Learn how to upload and analyze your first research paper",
      type: "guide",
      readTime: "5 min read",
      category: "Beginner",
    },
    {
      title: "Understanding Your Analysis Results",
      description: "Comprehensive guide to interpreting all metrics and scores",
      type: "guide",
      readTime: "8 min read",
      category: "Analysis",
    },
    {
      title: "Improving Your Manuscript Quality",
      description: "Step-by-step strategies to enhance your paper's publication readiness",
      type: "guide",
      readTime: "12 min read",
      category: "Advanced",
    },
    {
      title: "Academic Writing Best Practices",
      description: "Essential guidelines for writing high-quality research papers",
      type: "guide",
      readTime: "10 min read",
      category: "Writing",
    },
  ]

  const templates = [
    {
      title: "Research Paper Template - Science",
      description: "Standard template for scientific research papers",
      format: "DOCX",
      category: "Science",
      url: "https://docs.google.com/document/d/19sykpbNLlmyATD6Oz7MJL8C2Nrbua_Pt/edit?usp=sharing&ouid=107835245011298035935&rtpof=true&sd=true",
    },
    {
      title: "Research Paper Template - Humanities",
      description: "Template optimized for humanities research",
      format: "DOCX",
      category: "Humanities",
      url: "https://docs.google.com/document/d/1CvtpL5xIcAyYvUcB2L8aL0R99TezyQMK/edit?usp=sharing&ouid=107835245011298035935&rtpof=true&sd=true",
    },
    {
      title: "Literature Review Template",
      description: "Structured template for comprehensive literature reviews",
      format: "DOCX",
      category: "General",
      url: "https://drive.google.com/file/d/1u1AYLBzohz20MqPrx19AmcBxIaHJURzG/view?usp=sharing",
    },
  ]

  // Video tutorials section is commented out as requested
  /*
  const videos = [
    {
      title: "RECHK Platform Overview",
      description: "Complete walkthrough of all platform features",
      duration: "10:30",
      category: "Tutorial",
    },
    {
      title: "Interpreting Analysis Results",
      description: "How to read and act on your analysis dashboard",
      duration: "8:45",
      category: "Tutorial",
    },
    {
      title: "Best Practices for Academic Writing",
      description: "Expert tips for writing high-quality research papers",
      duration: "15:20",
      category: "Educational",
    },
  ]
  */

  const journals = {
    Q1: [
      {
        name: "Nature",
        impactFactor: "64.8",
        field: "Multidisciplinary Science",
        publisher: "Nature Publishing Group",
        url: "https://www.nature.com/",
      },
      {
        name: "Science",
        impactFactor: "56.9",
        field: "Multidisciplinary Science",
        publisher: "AAAS",
        url: "https://www.science.org/",
      },
      {
        name: "Cell",
        impactFactor: "66.9",
        field: "Cell Biology",
        publisher: "Elsevier",
        url: "https://www.cell.com/",
      },
      {
        name: "The Lancet",
        impactFactor: "202.7",
        field: "Medicine",
        publisher: "Elsevier",
        url: "https://www.thelancet.com/",
      },
      {
        name: "Nature Medicine",
        impactFactor: "87.2",
        field: "Medicine",
        publisher: "Nature Publishing Group",
        url: "https://www.nature.com/nm/",
      },
      {
        name: "Nature Biotechnology",
        impactFactor: "68.2",
        field: "Biotechnology",
        publisher: "Nature Publishing Group",
        url: "https://www.nature.com/nbt/",
      },
      {
        name: "NEJM",
        impactFactor: "176.1",
        field: "Medicine",
        publisher: "Massachusetts Medical Society",
        url: "https://www.nejm.org/",
      },
      {
        name: "PNAS",
        impactFactor: "11.2",
        field: "Multidisciplinary Science",
        publisher: "National Academy of Sciences",
        url: "https://www.pnas.org/",
      },
    ],
    Q2: [
      {
        name: "PLOS ONE",
        impactFactor: "3.7",
        field: "Multidisciplinary Science",
        publisher: "PLOS",
        url: "https://journals.plos.org/plosone/",
      },
      {
        name: "Scientific Reports",
        impactFactor: "4.6",
        field: "Multidisciplinary Science",
        publisher: "Nature Publishing Group",
        url: "https://www.nature.com/srep/",
      },
      {
        name: "Journal of Biological Chemistry",
        impactFactor: "5.6",
        field: "Biochemistry",
        publisher: "ASBMB",
        url: "https://www.jbc.org/",
      },
      {
        name: "Bioinformatics",
        impactFactor: "6.9",
        field: "Computational Biology",
        publisher: "Oxford University Press",
        url: "https://academic.oup.com/bioinformatics",
      },
      {
        name: "IEEE Transactions on Pattern Analysis",
        impactFactor: "24.3",
        field: "Computer Science",
        publisher: "IEEE",
        url: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=34",
      },
      {
        name: "Journal of Machine Learning Research",
        impactFactor: "6.0",
        field: "Machine Learning",
        publisher: "JMLR",
        url: "https://www.jmlr.org/",
      },
      {
        name: "BMJ Open",
        impactFactor: "3.0",
        field: "Medicine",
        publisher: "BMJ",
        url: "https://bmjopen.bmj.com/",
      },
      {
        name: "Frontiers in Neuroscience",
        impactFactor: "4.5",
        field: "Neuroscience",
        publisher: "Frontiers",
        url: "https://www.frontiersin.org/journals/neuroscience",
      },
    ],
    Q3: [
      {
        name: "BMC Bioinformatics",
        impactFactor: "3.3",
        field: "Bioinformatics",
        publisher: "BMC",
        url: "https://bmcbioinformatics.biomedcentral.com/",
      },
      {
        name: "Frontiers in Psychology",
        impactFactor: "4.2",
        field: "Psychology",
        publisher: "Frontiers Media",
        url: "https://www.frontiersin.org/journals/psychology",
      },
      {
        name: "International Journal of Molecular Sciences",
        impactFactor: "6.2",
        field: "Biochemistry",
        publisher: "MDPI",
        url: "https://www.mdpi.com/journal/ijms",
      },
      {
        name: "Applied Sciences",
        impactFactor: "2.8",
        field: "Engineering",
        publisher: "MDPI",
        url: "https://www.mdpi.com/journal/applsci",
      },
      {
        name: "Sustainability",
        impactFactor: "3.9",
        field: "Environmental Science",
        publisher: "MDPI",
        url: "https://www.mdpi.com/journal/sustainability",
      },
      {
        name: "Sensors",
        impactFactor: "3.9",
        field: "Engineering",
        publisher: "MDPI",
        url: "https://www.mdpi.com/journal/sensors",
      },
      {
        name: "Journal of Clinical Medicine",
        impactFactor: "4.2",
        field: "Medicine",
        publisher: "MDPI",
        url: "https://www.mdpi.com/journal/jcm",
      },
      {
        name: "Materials",
        impactFactor: "3.7",
        field: "Materials Science",
        publisher: "MDPI",
        url: "https://www.mdpi.com/journal/materials",
      },
    ],
    Q4: [
      {
        name: "International Journal of Environmental Research",
        impactFactor: "4.8",
        field: "Environmental Science",
        publisher: "Springer",
        url: "https://www.springer.com/journal/41742",
      },
      {
        name: "Journal of King Saud University - Science",
        impactFactor: "3.8",
        field: "Multidisciplinary Science",
        publisher: "Elsevier",
        url: "https://www.sciencedirect.com/journal/journal-of-king-saud-university-science",
      },
      {
        name: "Heliyon",
        impactFactor: "4.0",
        field: "Multidisciplinary Science",
        publisher: "Elsevier",
        url: "https://www.cell.com/heliyon/home",
      },
      {
        name: "Cogent Engineering",
        impactFactor: "2.2",
        field: "Engineering",
        publisher: "Taylor & Francis",
        url: "https://www.tandfonline.com/journals/oaen20",
      },
      {
        name: "Open Chemistry",
        impactFactor: "2.0",
        field: "Chemistry",
        publisher: "De Gruyter",
        url: "https://www.degruyter.com/journal/key/chem/html",
      },
      {
        name: "Open Physics",
        impactFactor: "1.9",
        field: "Physics",
        publisher: "De Gruyter",
        url: "https://www.degruyter.com/journal/key/phys/html",
      },
      {
        name: "Data in Brief",
        impactFactor: "1.8",
        field: "Multidisciplinary",
        publisher: "Elsevier",
        url: "https://www.journals.elsevier.com/data-in-brief",
      },
      {
        name: "Results in Physics",
        impactFactor: "2.1",
        field: "Physics",
        publisher: "Elsevier",
        url: "https://www.journals.elsevier.com/results-in-physics",
      },
    ],
  }

  const preprintServers = [
    {
      name: "arXiv",
      description: "Physics, Mathematics, Computer Science, Quantitative Biology, Statistics",
      url: "https://arxiv.org",
      submissions: "200,000+ annually",
      field: "STEM",
      established: "1991",
    },
    {
      name: "bioRxiv",
      description: "Biology and Life Sciences preprint server",
      url: "https://biorxiv.org",
      submissions: "50,000+ annually",
      field: "Biology",
      established: "2013",
    },
    {
      name: "medRxiv",
      description: "Medical and Health Sciences preprint server",
      url: "https://medrxiv.org",
      submissions: "30,000+ annually",
      field: "Medicine",
      established: "2019",
    },
    {
      name: "ChemRxiv",
      description: "Chemistry preprint server",
      url: "https://chemrxiv.org",
      submissions: "10,000+ annually",
      field: "Chemistry",
      established: "2017",
    },
    {
      name: "SSRN",
      description: "Social Sciences Research Network",
      url: "https://www.ssrn.com",
      submissions: "100,000+ annually",
      field: "Social Sciences",
      established: "1994",
    },
    {
      name: "Research Square",
      description: "Multidisciplinary preprint platform",
      url: "https://www.researchsquare.com",
      submissions: "25,000+ annually",
      field: "Multidisciplinary",
      established: "2018",
    },
    {
      name: "OSF Preprints",
      description: "Open Science Framework preprint service",
      url: "https://osf.io/preprints",
      submissions: "15,000+ annually",
      field: "Multidisciplinary",
      established: "2016",
    },
    {
      name: "PsyArXiv",
      description: "Psychology preprint archive",
      url: "https://psyarxiv.com",
      submissions: "8,000+ annually",
      field: "Psychology",
      established: "2016",
    },
  ]

  const metrics = [
    {
      id: "ai-score",
      title: "AI Score",
      icon: Target,
      color: "from-purple-500 to-purple-600",
      description: "Measures the likelihood that content in your paper was generated by artificial intelligence tools.",
      whatItIs:
        "The AI Score represents the percentage of your paper that our algorithms detect as potentially AI-generated content. This includes text that may have been created using tools like ChatGPT, GPT-4, or other language models.",
      whyItMatters:
        "Many academic institutions and journals now prohibit or restrict the use of AI-generated content. A high AI score can lead to rejection or academic misconduct allegations.",
      howToReduce: [
        "Write content in your own words and voice",
        "Use AI tools only for brainstorming or editing, not content generation",
        "Paraphrase and rewrite any AI-assisted content thoroughly",
        "Add personal insights and original analysis",
        "Ensure your writing style is consistent throughout the paper",
      ],
      acceptableRange:
        "Below 10% is generally acceptable, 10-20% requires attention, above 20% needs significant revision.",
    },
    {
      id: "plagiarism-score",
      title: "Plagiarism Score",
      icon: AlertTriangle,
      color: "from-red-500 to-red-600",
      description:
        "Detects similarities between your paper and existing published works, indicating potential plagiarism.",
      whatItIs:
        "The Plagiarism Score shows the percentage of your paper that matches existing sources in academic databases, web content, and published literature. It identifies both intentional and unintentional plagiarism.",
      whyItMatters:
        "Plagiarism is a serious academic offense that can result in paper rejection, academic penalties, or damage to your reputation. Even unintentional plagiarism can have severe consequences.",
      howToReduce: [
        "Always cite sources properly using the required citation style",
        "Paraphrase information in your own words rather than copying",
        "Use quotation marks for direct quotes and cite the source",
        "Keep detailed notes of all sources during research",
        "Use plagiarism detection tools before submission",
      ],
      acceptableRange: "Below 15% is typically acceptable, 15-25% needs review, above 25% requires major revision.",
    },
    {
      id: "referencing-quality",
      title: "Referencing Quality",
      icon: BookOpen,
      color: "from-blue-500 to-blue-600",
      description: "Evaluates the quality, relevance, and proper formatting of your citations and references.",
      whatItIs:
        "Referencing Quality assesses how well you've cited sources, the relevance of your references, citation formatting accuracy, and the currency of your sources.",
      whyItMatters:
        "Proper referencing demonstrates academic integrity, supports your arguments, and allows readers to verify your claims. Poor referencing can lead to rejection or credibility issues.",
      howToReduce: [
        "Use recent, peer-reviewed sources (within 5-10 years)",
        "Follow the exact citation style required by your target journal",
        "Ensure all in-text citations have corresponding reference entries",
        "Use reference management tools like Zotero or Mendeley",
        "Include a diverse range of high-quality sources",
      ],
      acceptableRange: "Above 80% is excellent, 60-80% is good, below 60% needs improvement.",
    },
    {
      id: "formatting-standards",
      title: "Formatting Standards",
      icon: FileText,
      color: "from-green-500 to-green-600",
      description: "Checks adherence to academic formatting standards including structure, layout, and presentation.",
      whatItIs:
        "Formatting Standards evaluate your paper's structure, heading hierarchy, font consistency, spacing, margins, figure/table formatting, and overall presentation quality.",
      whyItMatters:
        "Proper formatting shows professionalism and attention to detail. Many journals have strict formatting requirements, and poor formatting can lead to immediate rejection.",
      howToReduce: [
        "Follow your target journal's author guidelines exactly",
        "Use consistent heading styles and numbering",
        "Ensure proper spacing, margins, and font usage",
        "Format tables and figures according to standards",
        "Use journal templates when available",
      ],
      acceptableRange: "Above 90% is excellent, 70-90% is acceptable, below 70% needs significant improvement.",
    },
  ]

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Q1":
        return "from-emerald-500 to-emerald-600"
      case "Q2":
        return "from-blue-500 to-blue-600"
      case "Q3":
        return "from-amber-500 to-amber-600"
      case "Q4":
        return "from-slate-500 to-slate-600"
      default:
        return "from-gray-500 to-gray-600"
    }
  }

  const getTierBadgeColor = (tier: string) => {
    switch (tier) {
      case "Q1":
        return "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300"
      case "Q2":
        return "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
      case "Q3":
        return "bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300"
      case "Q4":
        return "bg-slate-100 dark:bg-slate-700/50 text-slate-800 dark:text-slate-300"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const scrollCarousel = (id: string, direction: "left" | "right") => {
    const carousel = document.getElementById(id)
    if (carousel) {
      const scrollAmount = direction === "left" ? -carousel.clientWidth / 2 : carousel.clientWidth / 2
      carousel.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  const faqs = [
    {
      id: "journal-choice",
      question: "How do I choose the right journal for my research?",
      answer:
        "Consider your research field, the journal's scope, impact factor, and target audience. Start with Q2-Q3 journals if you're new to publishing, and aim for Q1 journals as you gain experience.",
    },
    {
      id: "preprint-difference",
      question: "What's the difference between preprints and peer-reviewed papers?",
      answer:
        "Preprints are early versions of research papers shared before peer review, while peer-reviewed papers have undergone rigorous evaluation by experts in the field. Preprints allow for rapid dissemination but should be cited carefully.",
    },
    {
      id: "plagiarism-accuracy",
      question: "How accurate is the plagiarism detection?",
      answer:
        "Our plagiarism detection system uses advanced algorithms and compares against millions of academic sources, achieving over 95% accuracy in identifying potential plagiarism.",
    },
    {
      id: "file-formats",
      question: "What file formats are supported?",
      answer:
        "We support PDF, DOC, and DOCX formats for research papers. You can also upload ZIP files containing supplementary materials like images and data tables.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 relative overflow-hidden transition-colors duration-300">
      <FloatingElements3D />

      <div className="max-w-7xl mx-auto py-12 px-4 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-blue-600 dark:from-slate-100 dark:to-blue-400 bg-clip-text text-transparent mb-4">
            Academic Resources & Journal Directory
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Comprehensive resources to understand your analysis results, improve your research papers, and find the
            right journals for publication
          </p>
        </div>

        {/* Journal Directory Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center">
            <Award className="h-8 w-8 mr-3 text-blue-600 dark:text-blue-400" />
            Journal Directory by Quartile
          </h2>

          {Object.entries(journals).map(([tier, journalList]) => (
            <div key={tier} className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div
                    className={`bg-gradient-to-r ${getTierColor(tier)} rounded-full w-12 h-12 flex items-center justify-center mr-4`}
                  >
                    <span className="text-white font-bold text-lg">{tier}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{tier} Journals</h3>
                    <p className="text-slate-600 dark:text-slate-300">
                      {tier === "Q1" && "Top-tier journals with highest impact factors and prestige"}
                      {tier === "Q2" && "High-quality journals with strong reputation and good impact factors"}
                      {tier === "Q3" && "Reputable journals with moderate impact factors"}
                      {tier === "Q4" && "Emerging and specialized journals with growing impact"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => scrollCarousel(`carousel-${tier}`, "left")}
                    className="bg-white dark:bg-slate-700 shadow-md hover:bg-slate-100 dark:hover:bg-slate-600 p-2 rounded-full transition-colors"
                    aria-label="Scroll left"
                  >
                    <ChevronLeft className="h-6 w-6 text-slate-700 dark:text-slate-200" />
                  </button>
                  <button
                    onClick={() => scrollCarousel(`carousel-${tier}`, "right")}
                    className="bg-white dark:bg-slate-700 shadow-md hover:bg-slate-100 dark:hover:bg-slate-600 p-2 rounded-full transition-colors"
                    aria-label="Scroll right"
                  >
                    <ChevronRight className="h-6 w-6 text-slate-700 dark:text-slate-200" />
                  </button>
                </div>
              </div>

              <div
                id={`carousel-${tier}`}
                className="flex overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                <div className="flex gap-6">
                  {journalList.map((journal, index) => (
                    <a
                      key={index}
                      href={journal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/50 p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 dark:hover:bg-slate-700/50 flex-shrink-0 w-[300px] snap-start"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTierBadgeColor(tier)}`}>
                          {tier}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                            {journal.impactFactor}
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">{journal.name}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">{journal.field}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                        Published by {journal.publisher}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Impact Factor</span>
                        <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                          {journal.impactFactor}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Preprint Servers Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 flex items-center">
              <Database className="h-8 w-8 mr-3 text-green-600 dark:text-green-400" />
              Preprint Servers
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => scrollCarousel("carousel-preprints", "left")}
                className="bg-white dark:bg-slate-700 shadow-md hover:bg-slate-100 dark:hover:bg-slate-600 p-2 rounded-full transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-6 w-6 text-slate-700 dark:text-slate-200" />
              </button>
              <button
                onClick={() => scrollCarousel("carousel-preprints", "right")}
                className="bg-white dark:bg-slate-700 shadow-md hover:bg-slate-100 dark:hover:bg-slate-600 p-2 rounded-full transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-6 w-6 text-slate-700 dark:text-slate-200" />
              </button>
            </div>
          </div>

          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-4xl">
            Preprint servers allow researchers to share their work before peer review, enabling rapid dissemination of
            research findings and early feedback from the scientific community.
          </p>

          <div
            id="carousel-preprints"
            className="flex overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <div className="flex gap-6">
              {preprintServers.map((server, index) => (
                <a
                  key={index}
                  href={server.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/50 p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 dark:hover:bg-slate-700/50 flex-shrink-0 w-[350px] snap-start"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-full w-12 h-12 flex items-center justify-center">
                      <Globe className="text-white w-6 h-6" />
                    </div>
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-3 py-1 rounded-full text-xs font-medium">
                      {server.field}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{server.name}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{server.description}</p>

                  <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
                    <div className="flex justify-between">
                      <span>Established:</span>
                      <span className="font-medium">{server.established}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Submissions:</span>
                      <span className="font-medium">{server.submissions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>URL:</span>
                      <span className="font-medium text-blue-600 dark:text-blue-400">
                        {server.url.replace("https://", "")}
                      </span>
                    </div>
                  </div>

                  <div className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center justify-center gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Visit Platform
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Understanding Metrics Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center">
            <Target className="h-8 w-8 mr-3 text-blue-600 dark:text-blue-400" />
            Understanding Your Analysis Metrics
          </h2>
          <div className="space-y-4">
            {metrics.map((metric) => {
              const Icon = metric.icon
              const isExpanded = expandedMetric === metric.id

              return (
                <div
                  key={metric.id}
                  className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 overflow-hidden transition-all duration-300"
                >
                  <div className="p-6 cursor-pointer" onClick={() => toggleMetric(metric.id)}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`bg-gradient-to-r ${metric.color} rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0`}
                        >
                          <Icon className="text-white w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{metric.title}</h3>
                          <p className="text-slate-600 dark:text-slate-300 text-sm">{metric.description}</p>
                        </div>
                      </div>
                      <button
                        className="bg-white dark:bg-slate-700 shadow-md hover:bg-slate-100 dark:hover:bg-slate-600 p-2 rounded-full transition-colors"
                        aria-label={isExpanded ? "Collapse" : "Expand"}
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-5 w-5 text-slate-600 dark:text-slate-200" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-slate-600 dark:text-slate-200" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-3">What It Is</h4>
                          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                            {metric.whatItIs}
                          </p>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-3">
                            Why It Matters
                          </h4>
                          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                            {metric.whyItMatters}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-3 flex items-center">
                          <TrendingDown className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
                          How to Improve
                        </h4>
                        <ul className="space-y-2">
                          {metric.howToReduce.map((tip, tipIndex) => (
                            <li
                              key={tipIndex}
                              className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                            >
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                        <h5 className="font-semibold text-slate-800 dark:text-slate-100 text-sm mb-1">
                          Acceptable Range:
                        </h5>
                        <p className="text-slate-600 dark:text-slate-300 text-sm">{metric.acceptableRange}</p>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Guides Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
            <BookOpen className="h-6 w-6 mr-2 text-blue-600 dark:text-blue-400" />
            User Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guides.map((guide, index) => (
              <div
                key={index}
                className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 dark:hover:bg-slate-700/50"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-medium">
                    {guide.category}
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{guide.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">{guide.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">{guide.description}</p>
                <button className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium">
                  Read Guide
                  <ArrowRight className="h-4 w-4 ml-1" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Templates Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
            <FileText className="h-6 w-6 mr-2 text-green-600 dark:text-green-400" />
            Paper Templates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {templates.map((template, index) => (
              <div
                key={index}
                className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 dark:hover:bg-slate-700/50"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-3 py-1 rounded-full text-xs font-medium">
                    {template.category}
                  </span>
                  <span className="bg-slate-100 dark:bg-slate-700/50 text-slate-800 dark:text-slate-300 px-2 py-1 rounded text-xs font-medium">
                    {template.format}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">{template.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">{template.description}</p>
                <a
                  href={template.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-green-600 dark:text-green-400 hover:text-green-700 font-medium"
                >
                  <Download className="h-4 w-4 mr-1" />
                  Download Template
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Video Tutorials Section - Commented out as requested */}
        {/* 
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
            <Video className="h-6 w-6 mr-2 text-purple-600" />
            Video Tutorials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-32 flex items-center justify-center">
                  <Video className="h-12 w-12 text-white" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">
                      {video.category}
                    </span>
                    <span className="text-sm text-slate-500">{video.duration}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">{video.title}</h3>
                  <p className="text-slate-600 mb-4">{video.description}</p>
                  <button className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium">
                    Watch Video
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
        */}

        {/* FAQ Section */}
        <section>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">Frequently Asked Questions</h2>
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 p-8">
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="border-b border-slate-100 dark:border-slate-700 last:border-b-0 pb-4 last:pb-0"
                >
                  <button
                    className="w-full flex items-center justify-between py-2 text-left"
                    onClick={() => toggleFaq(faq.id)}
                  >
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{faq.question}</h3>
                    {expandedFaq === faq.id ? (
                      <ChevronUp className="h-5 w-5 text-slate-600 dark:text-slate-200 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-600 dark:text-slate-200 flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === faq.id && (
                    <p className="text-slate-600 dark:text-slate-300 pt-2 pb-1 text-sm">{faq.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
