"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { useCredits } from "@/context/credit-context"
import {
  Mail,
  Camera,
  Save,
  Edit3,
  BookOpen,
  Award,
  Briefcase,
  ExternalLink,
  Share2,
  Trash2,
  AlertCircle,
  Download,
  ChevronRight,
  Lock,
  Bell,
  LogOut,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ProfilePage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const { credits, transactions, analyses } = useCredits()
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [profileCompleteness, setProfileCompleteness] = useState(0)
  const [showShareModal, setShowShareModal] = useState(false)
  const [shareUrl, setShareUrl] = useState("")
  const [profileData, setProfileData] = useState({
    displayName: "",
    email: "",
    institution: "",
    researchField: "",
    bio: "",
    orcidId: "",
    githubUsername: "",
    googleScholarId: "",
    position: "",
    education: "",
    researchInterests: [] as string[],
    skills: [] as string[],
    achievements: [] as {
      id: string
      title: string
      year: string
      description: string
    }[],
    publications: [] as {
      id: string
      title: string
      authors: string
      journal: string
      year: string
      url: string
      thumbnail: string
      abstract: string
      citations: number
    }[],
    projects: [] as {
      id: string
      title: string
      description: string
      year: string
      url: string
      status: string
    }[],
    privacySettings: {
      publicProfile: true,
      showEmail: false,
      researchUpdates: true,
    },
  })

  const [imageFile, setImageFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const shareInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    if (user) {
      const savedPublications = localStorage.getItem(`publications_${user.uid}`)
      const savedProjects = localStorage.getItem(`projects_${user.uid}`)
      const savedAchievements = localStorage.getItem(`achievements_${user.uid}`)
      const savedResearchInterests = localStorage.getItem(`researchInterests_${user.uid}`)
      const savedSkills = localStorage.getItem(`skills_${user.uid}`)
      const savedProfileImage = localStorage.getItem(`profileImage_${user.uid}`)
      const savedPrivacySettings = localStorage.getItem(`privacySettings_${user.uid}`)

      if (savedProfileImage) {
        setImagePreview(savedProfileImage)
      }

      const profileDataObj = {
        displayName: user.displayName || "",
        email: user.email || "",
        institution: localStorage.getItem(`institution_${user.uid}`) || "",
        researchField: localStorage.getItem(`researchField_${user.uid}`) || "",
        bio: localStorage.getItem(`bio_${user.uid}`) || "",
        orcidId: localStorage.getItem(`orcidId_${user.uid}`) || "",
        githubUsername: localStorage.getItem(`githubUsername_${user.uid}`) || "",
        googleScholarId: localStorage.getItem(`googleScholarId_${user.uid}`) || "",
        position: localStorage.getItem(`position_${user.uid}`) || "",
        education: localStorage.getItem(`education_${user.uid}`) || "",
        researchInterests: savedResearchInterests ? JSON.parse(savedResearchInterests) : [],
        skills: savedSkills ? JSON.parse(savedSkills) : [],
        achievements: savedAchievements ? JSON.parse(savedAchievements) : [],
        publications: savedPublications ? JSON.parse(savedPublications) : [],
        projects: savedProjects ? JSON.parse(savedProjects) : [],
        privacySettings: savedPrivacySettings
          ? JSON.parse(savedPrivacySettings)
          : {
              publicProfile: true,
              showEmail: false,
              researchUpdates: true,
            },
      }

      setProfileData(profileDataObj)
      calculateProfileCompleteness(profileDataObj)

      // Generate share URL
      const baseUrl = window.location.origin
      setShareUrl(`${baseUrl}/profile/${user.uid}`)
    }
  }, [isAuthenticated, user, router])

  const calculateProfileCompleteness = (data: typeof profileData) => {
    // Define fields that contribute to profile completeness
    const fields = [
      !!data.displayName,
      !!data.institution,
      !!data.researchField,
      !!data.bio,
      !!data.position,
      !!data.education,
      data.researchInterests.length > 0,
      data.skills.length > 0,
      data.publications.length > 0,
      data.projects.length > 0,
      data.achievements.length > 0,
      !!data.orcidId,
      !!data.githubUsername,
      !!data.googleScholarId,
      !!(user?.photoURL || localStorage.getItem(`profileImage_${user?.uid}`)),
    ]

    // Calculate percentage
    const completedFields = fields.filter(Boolean).length
    const completeness = Math.round((completedFields / fields.length) * 100)
    setProfileCompleteness(completeness)
  }

  const handleSave = () => {
    if (!user) return

    // Force a re-render of the profile image when saving changes
    if (profileData.displayName) {
      // This will trigger a re-render of the component
      setProfileData({ ...profileData })
    }

    // Save profile data to localStorage
    localStorage.setItem(`institution_${user.uid}`, profileData.institution)
    localStorage.setItem(`researchField_${user.uid}`, profileData.researchField)
    localStorage.setItem(`bio_${user.uid}`, profileData.bio)
    localStorage.setItem(`orcidId_${user.uid}`, profileData.orcidId)
    localStorage.setItem(`githubUsername_${user.uid}`, profileData.githubUsername)
    localStorage.setItem(`googleScholarId_${user.uid}`, profileData.googleScholarId)
    localStorage.setItem(`position_${user.uid}`, profileData.position)
    localStorage.setItem(`education_${user.uid}`, profileData.education)
    localStorage.setItem(`researchInterests_${user.uid}`, JSON.stringify(profileData.researchInterests))
    localStorage.setItem(`skills_${user.uid}`, JSON.stringify(profileData.skills))
    localStorage.setItem(`publications_${user.uid}`, JSON.stringify(profileData.publications))
    localStorage.setItem(`projects_${user.uid}`, JSON.stringify(profileData.projects))
    localStorage.setItem(`achievements_${user.uid}`, JSON.stringify(profileData.achievements))
    localStorage.setItem(`privacySettings_${user.uid}`, JSON.stringify(profileData.privacySettings))

    // Recalculate profile completeness
    calculateProfileCompleteness(profileData)

    setIsEditing(false)
  }

  // Helper functions for managing collections
  const addPublication = () => {
    setProfileData({
      ...profileData,
      publications: [
        ...profileData.publications,
        {
          id: crypto.randomUUID(),
          title: "",
          authors: "",
          journal: "",
          year: "",
          url: "",
          thumbnail: "",
          abstract: "",
          citations: 0,
        },
      ],
    })
  }

  const updatePublication = (id: string, field: string, value: string | number) => {
    setProfileData({
      ...profileData,
      publications: profileData.publications.map((pub) => (pub.id === id ? { ...pub, [field]: value } : pub)),
    })
  }

  const removePublication = (id: string) => {
    setProfileData({
      ...profileData,
      publications: profileData.publications.filter((pub) => pub.id !== id),
    })
  }

  const addProject = () => {
    setProfileData({
      ...profileData,
      projects: [
        ...profileData.projects,
        {
          id: crypto.randomUUID(),
          title: "",
          description: "",
          year: "",
          url: "",
          status: "ongoing",
        },
      ],
    })
  }

  const updateProject = (id: string, field: string, value: string) => {
    setProfileData({
      ...profileData,
      projects: profileData.projects.map((proj) => (proj.id === id ? { ...proj, [field]: value } : proj)),
    })
  }

  const removeProject = (id: string) => {
    setProfileData({
      ...profileData,
      projects: profileData.projects.filter((proj) => proj.id !== id),
    })
  }

  const addAchievement = () => {
    setProfileData({
      ...profileData,
      achievements: [
        ...profileData.achievements,
        {
          id: crypto.randomUUID(),
          title: "",
          year: "",
          description: "",
        },
      ],
    })
  }

  const updateAchievement = (id: string, field: string, value: string) => {
    setProfileData({
      ...profileData,
      achievements: profileData.achievements.map((ach) => (ach.id === id ? { ...ach, [field]: value } : ach)),
    })
  }

  const removeAchievement = (id: string) => {
    setProfileData({
      ...profileData,
      achievements: profileData.achievements.filter((ach) => ach.id !== id),
    })
  }

  const addResearchInterest = () => {
    setProfileData({
      ...profileData,
      researchInterests: [...profileData.researchInterests, ""],
    })
  }

  const updateResearchInterest = (index: number, value: string) => {
    const updatedInterests = [...profileData.researchInterests]
    updatedInterests[index] = value
    setProfileData({
      ...profileData,
      researchInterests: updatedInterests,
    })
  }

  const removeResearchInterest = (index: number) => {
    setProfileData({
      ...profileData,
      researchInterests: profileData.researchInterests.filter((_, i) => i !== index),
    })
  }

  const addSkill = () => {
    setProfileData({
      ...profileData,
      skills: [...profileData.skills, ""],
    })
  }

  const updateSkill = (index: number, value: string) => {
    const updatedSkills = [...profileData.skills]
    updatedSkills[index] = value
    setProfileData({
      ...profileData,
      skills: updatedSkills,
    })
  }

  const removeSkill = (index: number) => {
    setProfileData({
      ...profileData,
      skills: profileData.skills.filter((_, i) => i !== index),
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setImageFile(file)

      // Create a URL for the image preview
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result && user) {
          const imageDataUrl = event.target.result as string
          // Set the preview
          setImagePreview(imageDataUrl)

          // In a real app, you would upload this to storage
          // For now, we'll just store it in localStorage
          localStorage.setItem(`profileImage_${user.uid}`, imageDataUrl)

          // Force a re-render
          setProfileData({ ...profileData })

          // Update profile completeness
          calculateProfileCompleteness({ ...profileData })
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const removeProfileImage = () => {
    if (user) {
      // Remove from localStorage
      localStorage.removeItem(`profileImage_${user.uid}`)
      // Clear preview
      setImagePreview(null)
      // Clear file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
      // Force re-render
      setProfileData({ ...profileData })

      // Update profile completeness
      calculateProfileCompleteness({ ...profileData })
    }
  }

  const getInitials = () => {
    if (profileData.displayName) {
      return profileData.displayName
        .trim()
        .split(/\s+/)
        .map((name) => name[0])
        .join("")
        .toUpperCase()
        .substring(0, 2)
    } else if (user?.email) {
      return user.email[0].toUpperCase()
    }
    return "U"
  }

  const handlePrivacySettingChange = (setting: keyof typeof profileData.privacySettings, value: boolean) => {
    setProfileData({
      ...profileData,
      privacySettings: {
        ...profileData.privacySettings,
        [setting]: value,
      },
    })
  }

  const copyShareUrl = () => {
    if (shareInputRef.current) {
      shareInputRef.current.select()
      document.execCommand("copy")
      // You could add a toast notification here
      alert("Profile URL copied to clipboard!")
    }
  }

  const exportToCV = () => {
    // In a real app, this would generate a PDF or Word document
    // For now, we'll just create a text representation
    const cvContent = `
CURRICULUM VITAE

${profileData.displayName}
${profileData.position}${profileData.institution ? ` at ${profileData.institution}` : ""}
${profileData.email}

EDUCATION
${profileData.education || "Not specified"}

RESEARCH INTERESTS
${profileData.researchInterests.join(", ") || "Not specified"}

SKILLS
${profileData.skills.join(", ") || "Not specified"}

PUBLICATIONS
${
  profileData.publications.length > 0
    ? profileData.publications
        .map(
          (pub) =>
            `${pub.authors || profileData.displayName} (${pub.year || "n.d."}). ${pub.title}. ${pub.journal || ""}.`,
        )
        .join("\n")
    : "No publications listed"
}

PROJECTS
${
  profileData.projects.length > 0
    ? profileData.projects
        .map((proj) => `${proj.title} (${proj.year || "n.d."}) - ${proj.status}\n${proj.description || ""}`)
        .join("\n\n")
    : "No projects listed"
}

ACHIEVEMENTS & AWARDS
${
  profileData.achievements.length > 0
    ? profileData.achievements
        .map((ach) => `${ach.title} (${ach.year || "n.d."})\n${ach.description || ""}`)
        .join("\n\n")
    : "No achievements listed"
}

ONLINE PROFILES
${profileData.orcidId ? `ORCID: https://orcid.org/${profileData.orcidId}` : ""}
${profileData.githubUsername ? `GitHub: https://github.com/${profileData.githubUsername}` : ""}
${
  profileData.googleScholarId
    ? `Google Scholar: https://scholar.google.com/citations?user=${profileData.googleScholarId}`
    : ""
}

Generated on ${new Date().toLocaleDateString()}
    `

    // Create a blob and download it
    const blob = new Blob([cvContent], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${profileData.displayName || "researcher"}_cv.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const totalSpent = transactions.reduce((sum, transaction) => sum + transaction.amountPaid, 0)
  const totalAnalyses = analyses.length
  const successfulAnalyses = analyses.filter((a) => a.status === "completed").length
  const totalCitations = profileData.publications.reduce((sum, pub) => sum + pub.citations, 0)

  if (!isAuthenticated || !user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            {/* Profile Image */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 overflow-hidden">
                {imagePreview || user.photoURL ? (
                  <Image
                    src={imagePreview || user.photoURL || "/placeholder.svg"}
                    alt={profileData.displayName || "User"}
                    width={128}
                    height={128}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-white font-bold text-4xl">
                    {getInitials()}
                  </div>
                )}
              </div>
              {isEditing && (
                <>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                    aria-label="Upload profile picture"
                  />
                  <div className="absolute bottom-0 right-0 flex gap-1">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors"
                      aria-label="Change profile picture"
                      title="Upload new image"
                    >
                      <Camera className="h-4 w-4" />
                    </button>
                    {(imagePreview || user.photoURL) && (
                      <button
                        onClick={removeProfileImage}
                        className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                        aria-label="Remove profile picture"
                        title="Remove image"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
                    {profileData.displayName || "Researcher"}
                  </h1>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">
                    {profileData.position || "Research Position"}{" "}
                    {profileData.institution && `at ${profileData.institution}`}
                  </p>
                </div>
                <div className="mt-4 md:mt-0 flex flex-wrap justify-center md:justify-end gap-2">
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-colors border border-blue-200 dark:border-blue-800"
                    >
                      <Edit3 className="h-4 w-4" />
                      Edit Profile
                    </button>
                  )}
                  {isEditing && (
                    <>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                      >
                        <Save className="h-4 w-4" />
                        Save Changes
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => setShowShareModal(true)}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
                  >
                    <Share2 className="h-4 w-4" />
                    Share
                  </button>
                  <button
                    onClick={exportToCV}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
                  >
                    <Download className="h-4 w-4" />
                    Export CV
                  </button>
                </div>
              </div>

              {/* Contact & Social */}
              <div className="flex flex-wrap gap-4 mt-4 justify-center md:justify-start">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Mail className="h-4 w-4" />
                  <span>{profileData.email}</span>
                </div>
                {profileData.institution && (
                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <Briefcase className="h-4 w-4" />
                    <span>{profileData.institution}</span>
                  </div>
                )}
                {profileData.researchField && (
                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <BookOpen className="h-4 w-4" />
                    <span>{profileData.researchField}</span>
                  </div>
                )}

                {/* Social Links */}
                <div className="flex items-center gap-3 ml-auto">
                  {profileData.orcidId && (
                    <a
                      href={`https://orcid.org/${profileData.orcidId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors"
                      title={`ORCID: ${profileData.orcidId}`}
                      aria-label="View ORCID profile"
                    >
                      <svg height="16" width="16" viewBox="0 0 256 256">
                        <path
                          d="M128 0C57.3 0 0 57.3 0 128s57.3 128 128 128 128-57.3 128-128S198.7 0 128 0z"
                          fill="#A6CE39"
                        />
                        <path
                          d="M86.3 186.2H70.9V79.1h15.4v107.1zm22.6-107.1h41.6c39.6 0 57 28.3 57 53.6 0 27.5-21.5 53.6-56.8 53.6h-41.8V79.1zm15.4 93.3h24.5c34.9 0 42.9-26.5 42.9-39.7C191.7 111.2 178 93 148 93h-23.7v79.4zM88.7 56.8c0 5.5-4.5 10.1-10.1 10.1s-10.1-4.6-10.1-10.1c0-5.6 4.5-10.1 10.1-10.1s10.1 4.6 10.1 10.1z"
                          fill="#FFF"
                        />
                      </svg>
                    </a>
                  )}
                  {profileData.githubUsername && (
                    <a
                      href={`https://github.com/${profileData.githubUsername}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                      title={`GitHub: ${profileData.githubUsername}`}
                      aria-label="View GitHub profile"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                      </svg>
                    </a>
                  )}
                  {profileData.googleScholarId && (
                    <a
                      href={`https://scholar.google.com/citations?user=${profileData.googleScholarId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                      title={`Google Scholar: ${profileData.googleScholarId}`}
                      aria-label="View Google Scholar profile"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              {/* Bio */}
              <div className="mt-6">
                {isEditing ? (
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    placeholder="Tell us about your research interests and background..."
                    rows={4}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                  />
                ) : (
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {profileData.bio || "No bio added yet. Click 'Edit Profile' to add your bio."}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Profile Completeness */}
          <div className="mt-6 border-t border-slate-200 dark:border-slate-700 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Profile Completeness: {profileCompleteness}%
                </span>
                {profileCompleteness < 70 && (
                  <div className="flex items-center text-amber-600 dark:text-amber-400 text-xs">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Complete your profile to increase visibility
                  </div>
                )}
              </div>
              <div className="w-full sm:w-1/2 bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                <div
                  className={`h-2.5 rounded-full ${
                    profileCompleteness < 30 ? "bg-red-500" : profileCompleteness < 70 ? "bg-amber-500" : "bg-green-500"
                  }`}
                  style={{ width: `${profileCompleteness}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8 border-b border-slate-200 dark:border-slate-700 overflow-x-auto">
          <nav className="flex -mb-px min-w-max">
            <button
              onClick={() => setActiveTab("overview")}
              className={`inline-flex items-center px-4 py-2 border-b-2 text-sm font-medium ${
                activeTab === "overview"
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("publications")}
              className={`inline-flex items-center px-4 py-2 border-b-2 text-sm font-medium ${
                activeTab === "publications"
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
              }`}
            >
              Publications
            </button>
            <button
              onClick={() => setActiveTab("projects")}
              className={`inline-flex items-center px-4 py-2 border-b-2 text-sm font-medium ${
                activeTab === "projects"
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
              }`}
            >
              Projects
            </button>
            <button
              onClick={() => setActiveTab("achievements")}
              className={`inline-flex items-center px-4 py-2 border-b-2 text-sm font-medium ${
                activeTab === "achievements"
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
              }`}
            >
              Achievements
            </button>
            <button
              onClick={() => setActiveTab("metrics")}
              className={`inline-flex items-center px-4 py-2 border-b-2 text-sm font-medium ${
                activeTab === "metrics"
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
              }`}
            >
              Metrics
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`inline-flex items-center px-4 py-2 border-b-2 text-sm font-medium ${
                activeTab === "settings"
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
              }`}
            >
              Settings
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Research Interests */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Research Interests</h2>
                    {isEditing && (
                      <button
                        onClick={addResearchInterest}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm"
                      >
                        + Add Interest
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-3">
                      {profileData.researchInterests.map((interest, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={interest}
                            onChange={(e) => updateResearchInterest(index, e.target.value)}
                            className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                          />
                          <button
                            onClick={() => removeResearchInterest(index)}
                            className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M18 6L6 18"></path>
                              <path d="M6 6l12 12"></path>
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {profileData.researchInterests.length > 0 ? (
                        profileData.researchInterests.map((interest, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                          >
                            {interest}
                          </span>
                        ))
                      ) : (
                        <p className="text-slate-500 dark:text-slate-400 italic">No research interests added yet</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Education & Experience */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                  <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-4">
                    Education & Experience
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-md font-medium text-slate-700 dark:text-slate-200 mb-2">Current Position</h3>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profileData.position}
                          onChange={(e) => setProfileData({ ...profileData, position: e.target.value })}
                          placeholder="e.g. Associate Professor, Research Scientist"
                          className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                        />
                      ) : (
                        <p className="text-slate-600 dark:text-slate-300">
                          {profileData.position || "No position added yet"}
                        </p>
                      )}
                    </div>

                    <div>
                      <h3 className="text-md font-medium text-slate-700 dark:text-slate-200 mb-2">Education</h3>
                      {isEditing ? (
                        <textarea
                          value={profileData.education}
                          onChange={(e) => setProfileData({ ...profileData, education: e.target.value })}
                          placeholder="e.g. Ph.D. in Computer Science, Stanford University, 2018"
                          rows={3}
                          className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                        />
                      ) : (
                        <p className="text-slate-600 dark:text-slate-300 whitespace-pre-line">
                          {profileData.education || "No education details added yet"}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Skills & Expertise</h2>
                    {isEditing && (
                      <button
                        onClick={addSkill}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm"
                      >
                        + Add Skill
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-3">
                      {profileData.skills.map((skill, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={skill}
                            onChange={(e) => updateSkill(index, e.target.value)}
                            className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                          />
                          <button
                            onClick={() => removeSkill(index)}
                            className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M18 6L6 18"></path>
                              <path d="M6 6l12 12"></path>
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {profileData.skills.length > 0 ? (
                        profileData.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm"
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <p className="text-slate-500 dark:text-slate-400 italic">No skills added yet</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Featured Publications */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Featured Publications</h2>
                    <Link
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        setActiveTab("publications")
                      }}
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm"
                    >
                      View All →
                    </Link>
                  </div>

                  {profileData.publications.length > 0 ? (
                    <div className="space-y-4">
                      {profileData.publications.slice(0, 3).map((pub) => (
                        <div
                          key={pub.id}
                          className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <h3 className="font-medium text-slate-800 dark:text-slate-100">{pub.title}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                            {pub.authors || profileData.displayName}
                          </p>
                          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            {pub.journal}
                            {pub.journal && pub.year && ", "}
                            {pub.year}
                            {pub.citations > 0 && ` • ${pub.citations} citations`}
                          </p>
                          {pub.url && (
                            <a
                              href={pub.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:underline text-sm mt-2 inline-flex items-center gap-1"
                            >
                              View publication
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-500 dark:text-slate-400 italic">No publications added yet</p>
                  )}
                </div>
              </div>
            )}

            {/* Publications Tab */}
            {activeTab === "publications" && (
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Publications</h2>
                  <div className="flex gap-2">
                    {isEditing && (
                      <button
                        onClick={addPublication}
                        className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Add Publication
                      </button>
                    )}
                    <button className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      Import from Google Scholar
                    </button>
                  </div>
                </div>

                {profileData.publications.length === 0 ? (
                  <div className="text-center py-12">
                    <BookOpen className="h-12 w-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">No publications yet</h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                      {isEditing
                        ? "Click the 'Add Publication' button to add your research publications."
                        : "Your publications will appear here. Click 'Edit Profile' to add them."}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {profileData.publications.map((pub) => (
                      <div
                        key={pub.id}
                        className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden"
                      >
                        {isEditing ? (
                          <div className="p-4 space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Title
                              </label>
                              <input
                                type="text"
                                value={pub.title}
                                onChange={(e) => updatePublication(pub.id, "title", e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Authors
                              </label>
                              <input
                                type="text"
                                value={pub.authors}
                                onChange={(e) => updatePublication(pub.id, "authors", e.target.value)}
                                placeholder="e.g. Smith, J., Jones, A., et al."
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                  Journal/Conference
                                </label>
                                <input
                                  type="text"
                                  value={pub.journal}
                                  onChange={(e) => updatePublication(pub.id, "journal", e.target.value)}
                                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                  Year
                                </label>
                                <input
                                  type="text"
                                  value={pub.year}
                                  onChange={(e) => updatePublication(pub.id, "year", e.target.value)}
                                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                URL (optional)
                              </label>
                              <input
                                type="url"
                                value={pub.url}
                                onChange={(e) => updatePublication(pub.id, "url", e.target.value)}
                                placeholder="https://"
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Abstract
                              </label>
                              <textarea
                                value={pub.abstract}
                                onChange={(e) => updatePublication(pub.id, "abstract", e.target.value)}
                                rows={3}
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                  Citations
                                </label>
                                <input
                                  type="number"
                                  value={pub.citations}
                                  onChange={(e) =>
                                    updatePublication(pub.id, "citations", Number.parseInt(e.target.value) || 0)
                                  }
                                  min="0"
                                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                  Thumbnail URL (optional)
                                </label>
                                <input
                                  type="url"
                                  value={pub.thumbnail}
                                  onChange={(e) => updatePublication(pub.id, "thumbnail", e.target.value)}
                                  placeholder="https://"
                                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                                />
                              </div>
                            </div>

                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => removePublication(pub.id)}
                                className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm flex items-center gap-1"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M3 6h18" />
                                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                  <line x1="10" y1="11" x2="10" y2="17" />
                                  <line x1="14" y1="11" x2="14" y2="17" />
                                </svg>
                                Remove Publication
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col md:flex-row">
                            {pub.thumbnail && (
                              <div className="md:w-1/4">
                                <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-700">
                                  <Image
                                    src={pub.thumbnail || "/placeholder.svg"}
                                    alt={pub.title}
                                    width={200}
                                    height={150}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              </div>
                            )}
                            <div className={`p-4 ${pub.thumbnail ? "md:w-3/4" : "w-full"}`}>
                              <h3 className="font-medium text-lg text-slate-800 dark:text-slate-100">{pub.title}</h3>
                              <p className="text-slate-600 dark:text-slate-300 mt-1">
                                {pub.authors || profileData.displayName}
                              </p>
                              <p className="text-slate-500 dark:text-slate-400 mt-1">
                                {pub.journal}
                                {pub.journal && pub.year && ", "}
                                {pub.year}
                                {pub.citations > 0 && ` • ${pub.citations} citations`}
                              </p>
                              {pub.abstract && (
                                <p className="text-slate-700 dark:text-slate-300 mt-3 text-sm line-clamp-3">
                                  {pub.abstract}
                                </p>
                              )}
                              {pub.url && (
                                <div className="mt-3">
                                  <a
                                    href={pub.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 dark:text-blue-400 hover:underline text-sm inline-flex items-center gap-1"
                                  >
                                    View publication
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === "projects" && (
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Research Projects</h2>
                  {isEditing && (
                    <button
                      onClick={addProject}
                      className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                      Add Project
                    </button>
                  )}
                </div>

                {profileData.projects.length === 0 ? (
                  <div className="text-center py-12">
                    <Briefcase className="h-12 w-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">No projects yet</h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                      {isEditing
                        ? "Click the 'Add Project' button to add your research projects."
                        : "Your projects will appear here. Click 'Edit Profile' to add them."}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {profileData.projects.map((project) => (
                      <div
                        key={project.id}
                        className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden"
                      >
                        {isEditing ? (
                          <div className="p-4 space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Project Title
                              </label>
                              <input
                                type="text"
                                value={project.title}
                                onChange={(e) => updateProject(project.id, "title", e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Description
                              </label>
                              <textarea
                                value={project.description}
                                onChange={(e) => updateProject(project.id, "description", e.target.value)}
                                rows={3}
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                  Year
                                </label>
                                <input
                                  type="text"
                                  value={project.year}
                                  onChange={(e) => updateProject(project.id, "year", e.target.value)}
                                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                  Status
                                </label>
                                <select
                                  value={project.status}
                                  onChange={(e) => updateProject(project.id, "status", e.target.value)}
                                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                                >
                                  <option value="ongoing">Ongoing</option>
                                  <option value="completed">Completed</option>
                                  <option value="planned">Planned</option>
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                URL (optional)
                              </label>
                              <input
                                type="url"
                                value={project.url}
                                onChange={(e) => updateProject(project.id, "url", e.target.value)}
                                placeholder="https://"
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                              />
                            </div>

                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => removeProject(project.id)}
                                className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm flex items-center gap-1"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M3 6h18" />
                                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                  <line x1="10" y1="11" x2="10" y2="17" />
                                  <line x1="14" y1="11" x2="14" y2="17" />
                                </svg>
                                Remove Project
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4">
                            <div className="flex justify-between items-start">
                              <h3 className="font-medium text-lg text-slate-800 dark:text-slate-100">
                                {project.title}
                              </h3>
                              <span
                                className={`px-2 py-1 text-xs rounded-full ${
                                  project.status === "completed"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                    : project.status === "ongoing"
                                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                      : "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                                }`}
                              >
                                {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                              </span>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 mt-1">{project.year}</p>
                            <p className="text-slate-700 dark:text-slate-300 mt-3 text-sm">{project.description}</p>
                            {project.url && (
                              <div className="mt-3">
                                <a
                                  href={project.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 dark:text-blue-400 hover:underline text-sm inline-flex items-center gap-1"
                                >
                                  View project
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Achievements Tab */}
            {activeTab === "achievements" && (
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Achievements & Awards</h2>
                  {isEditing && (
                    <button
                      onClick={addAchievement}
                      className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                      Add Achievement
                    </button>
                  )}
                </div>

                {profileData.achievements.length === 0 ? (
                  <div className="text-center py-12">
                    <Award className="h-12 w-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">No achievements yet</h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                      {isEditing
                        ? "Click the 'Add Achievement' button to add your awards and achievements."
                        : "Your achievements will appear here. Click 'Edit Profile' to add them."}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {profileData.achievements.map((achievement) => (
                      <div
                        key={achievement.id}
                        className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden"
                      >
                        {isEditing ? (
                          <div className="p-4 space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Achievement Title
                              </label>
                              <input
                                type="text"
                                value={achievement.title}
                                onChange={(e) => updateAchievement(achievement.id, "title", e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Year
                              </label>
                              <input
                                type="text"
                                value={achievement.year}
                                onChange={(e) => updateAchievement(achievement.id, "year", e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Description
                              </label>
                              <textarea
                                value={achievement.description}
                                onChange={(e) => updateAchievement(achievement.id, "description", e.target.value)}
                                rows={3}
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                              />
                            </div>

                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => removeAchievement(achievement.id)}
                                className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm flex items-center gap-1"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M3 6h18" />
                                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                  <line x1="10" y1="11" x2="10" y2="17" />
                                  <line x1="14" y1="11" x2="14" y2="17" />
                                </svg>
                                Remove Achievement
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4">
                            <div className="flex justify-between items-start">
                              <h3 className="font-medium text-lg text-slate-800 dark:text-slate-100">
                                {achievement.title}
                              </h3>
                              <span className="text-slate-500 dark:text-slate-400">{achievement.year}</span>
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 mt-3 text-sm">{achievement.description}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Metrics Tab */}
            {activeTab === "metrics" && (
              <div className="space-y-8">
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                  <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-6">Citation Metrics</h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Total Citations</div>
                      <div className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-1">{totalCitations}</div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
                      <div className="text-sm text-slate-500 dark:text-slate-400">h-index</div>
                      <div className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-1">
                        {Math.min(3, profileData.publications.length)}
                      </div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
                      <div className="text-sm text-slate-500 dark:text-slate-400">i10-index</div>
                      <div className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-1">
                        {profileData.publications.filter((pub) => pub.citations >= 10).length}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-lg font-medium text-slate-800 dark:text-slate-100 mb-4">
                      Citations by Publication
                    </h3>
                    <div className="space-y-2">
                      {profileData.publications.length > 0 ? (
                        profileData.publications
                          .sort((a, b) => b.citations - a.citations)
                          .map((pub) => (
                            <div
                              key={pub.id}
                              className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
                            >
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                                  {pub.title}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">
                                  {pub.journal}
                                  {pub.journal && pub.year && ", "}
                                  {pub.year}
                                </p>
                              </div>
                              <div className="ml-4 flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-800 dark:text-blue-400 font-medium">
                                {pub.citations}
                              </div>
                            </div>
                          ))
                      ) : (
                        <p className="text-slate-500 dark:text-slate-400 italic">No publications added yet</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 text-center">
                    <button className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mx-auto">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      Import metrics from Google Scholar
                    </button>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                  <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-6">Platform Activity</h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Total Analyses</div>
                      <div className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-1">{totalAnalyses}</div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Successful Analyses</div>
                      <div className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-1">
                        {successfulAnalyses}
                      </div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Credits Used</div>
                      <div className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-1">
                        {credits.toFixed(0)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-8">
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                  <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-6">Account Settings</h2>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-md font-medium text-slate-700 dark:text-slate-200 mb-4">
                        Personal Information
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Display Name
                          </label>
                          <input
                            type="text"
                            value={profileData.displayName}
                            onChange={(e) => setProfileData({ ...profileData, displayName: e.target.value })}
                            disabled={!isEditing}
                            className={`w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg ${
                              isEditing
                                ? "focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700"
                                : "bg-slate-50 dark:bg-slate-800 cursor-not-allowed"
                            } text-slate-900 dark:text-slate-100`}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Email Address
                          </label>
                          <input
                            type="email"
                            value={profileData.email}
                            disabled
                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-800 cursor-not-allowed text-slate-900 dark:text-slate-100"
                          />
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Email address cannot be changed
                          </p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Institution
                          </label>
                          <input
                            type="text"
                            value={profileData.institution}
                            onChange={(e) => setProfileData({ ...profileData, institution: e.target.value })}
                            disabled={!isEditing}
                            placeholder="e.g. Stanford University"
                            className={`w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg ${
                              isEditing
                                ? "focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700"
                                : "bg-slate-50 dark:bg-slate-800 cursor-not-allowed"
                            } text-slate-900 dark:text-slate-100`}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Research Field
                          </label>
                          <input
                            type="text"
                            value={profileData.researchField}
                            onChange={(e) => setProfileData({ ...profileData, researchField: e.target.value })}
                            disabled={!isEditing}
                            placeholder="e.g. Computer Science, Biology"
                            className={`w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg ${
                              isEditing
                                ? "focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700"
                                : "bg-slate-50 dark:bg-slate-800 cursor-not-allowed"
                            } text-slate-900 dark:text-slate-100`}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
                      <h3 className="text-md font-medium text-slate-700 dark:text-slate-200 mb-4">Connect Accounts</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            ORCID ID
                          </label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 py-2 rounded-l-lg border border-r-0 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 sm:text-sm">
                              https://orcid.org/
                            </span>
                            <input
                              type="text"
                              value={profileData.orcidId}
                              onChange={(e) => setProfileData({ ...profileData, orcidId: e.target.value })}
                              disabled={!isEditing}
                              placeholder="0000-0000-0000-0000"
                              className={`flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-r-lg ${
                                isEditing
                                  ? "focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700"
                                  : "bg-slate-50 dark:bg-slate-800 cursor-not-allowed"
                              } text-slate-900 dark:text-slate-100`}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            GitHub Username
                          </label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 py-2 rounded-l-lg border border-r-0 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 sm:text-sm">
                              github.com/
                            </span>
                            <input
                              type="text"
                              value={profileData.githubUsername}
                              onChange={(e) => setProfileData({ ...profileData, githubUsername: e.target.value })}
                              disabled={!isEditing}
                              placeholder="username"
                              className={`flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-r-lg ${
                                isEditing
                                  ? "focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700"
                                  : "bg-slate-50 dark:bg-slate-800 cursor-not-allowed"
                              } text-slate-900 dark:text-slate-100`}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Google Scholar ID
                          </label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 py-2 rounded-l-lg border border-r-0 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 sm:text-sm">
                              scholar.google.com/citations?user=
                            </span>
                            <input
                              type="text"
                              value={profileData.googleScholarId}
                              onChange={(e) => setProfileData({ ...profileData, googleScholarId: e.target.value })}
                              disabled={!isEditing}
                              placeholder="XXXXXXXXXXXX"
                              className={`flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-r-lg ${
                                isEditing
                                  ? "focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700"
                                  : "bg-slate-50 dark:bg-slate-800 cursor-not-allowed"
                              } text-slate-900 dark:text-slate-100`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
                      <h3 className="text-md font-medium text-slate-700 dark:text-slate-200 mb-4">Privacy Settings</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Public Profile</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              Allow others to view your profile
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={profileData.privacySettings.publicProfile}
                              onChange={(e) => handlePrivacySettingChange("publicProfile", e.target.checked)}
                              disabled={!isEditing}
                              className="sr-only peer"
                            />
                            <div
                              className={`w-11 h-6 rounded-full peer ${
                                isEditing ? "cursor-pointer" : "cursor-not-allowed"
                              } ${
                                profileData.privacySettings.publicProfile
                                  ? "bg-blue-600 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800"
                                  : "bg-slate-200 dark:bg-slate-700 peer-focus:ring-slate-300 dark:peer-focus:ring-slate-800"
                              } peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all`}
                            ></div>
                          </label>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                              Show Email Address
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              Display your email on your public profile
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={profileData.privacySettings.showEmail}
                              onChange={(e) => handlePrivacySettingChange("showEmail", e.target.checked)}
                              disabled={!isEditing}
                              className="sr-only peer"
                            />
                            <div
                              className={`w-11 h-6 rounded-full peer ${
                                isEditing ? "cursor-pointer" : "cursor-not-allowed"
                              } ${
                                profileData.privacySettings.showEmail
                                  ? "bg-blue-600 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800"
                                  : "bg-slate-200 dark:bg-slate-700 peer-focus:ring-slate-300 dark:peer-focus:ring-slate-800"
                              } peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all`}
                            ></div>
                          </label>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Research Updates</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              Receive emails about research opportunities and updates
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={profileData.privacySettings.researchUpdates}
                              onChange={(e) => handlePrivacySettingChange("researchUpdates", e.target.checked)}
                              disabled={!isEditing}
                              className="sr-only peer"
                            />
                            <div
                              className={`w-11 h-6 rounded-full peer ${
                                isEditing ? "cursor-pointer" : "cursor-not-allowed"
                              } ${
                                profileData.privacySettings.researchUpdates
                                  ? "bg-blue-600 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800"
                                  : "bg-slate-200 dark:bg-slate-700 peer-focus:ring-slate-300 dark:peer-focus:ring-slate-800"
                              } peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all`}
                            ></div>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
                      <h3 className="text-md font-medium text-slate-700 dark:text-slate-200 mb-4">Account Actions</h3>
                      <div className="space-y-4">
                        <button className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100">
                          <Lock className="h-4 w-4" />
                          Change Password
                        </button>
                        <button className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100">
                          <Bell className="h-4 w-4" />
                          Notification Settings
                        </button>
                        <button className="flex items-center gap-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300">
                          <LogOut className="h-4 w-4" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            {/* Profile Stats */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">Profile Stats</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400">Publications</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {profileData.publications.length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400">Citations</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{totalCitations}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400">Projects</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{profileData.projects.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400">Analyses</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{totalAnalyses}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400">Credits</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{credits.toFixed(0)}</span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">Recent Activity</h2>
              {analyses.length > 0 ? (
                <div className="space-y-4">
                  {analyses.slice(0, 3).map((analysis, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div
                        className={`w-2 h-2 mt-2 rounded-full ${
                          analysis.status === "completed"
                            ? "bg-green-500"
                            : analysis.status === "failed"
                              ? "bg-red-500"
                              : "bg-amber-500"
                        }`}
                      ></div>
                      <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{analysis.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {new Date(analysis.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                  <Link
                    href="/history"
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm flex items-center gap-1 mt-2"
                  >
                    View all activity
                    <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              ) : (
                <p className="text-slate-500 dark:text-slate-400 italic">No recent activity</p>
              )}
            </div>

            {/* Recommended Resources */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">Recommended Resources</h2>
              <div className="space-y-3">
                <Link
                  href="/resources"
                  className="block p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Improving Research Paper Readability
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Tips for making your research more accessible
                  </p>
                </Link>
                <Link
                  href="/resources"
                  className="block p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Journal Selection Strategies
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    How to choose the right journal for your research
                  </p>
                </Link>
                <Link
                  href="/resources"
                  className="block p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Effective Research Collaboration
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Best practices for working with co-authors
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-4">Share Your Profile</h3>
            <p className="text-slate-600 dark:text-slate-300 mb-4">
              Share your profile with colleagues and collaborators.
            </p>
            <div className="flex items-center mb-4">
              <input
                ref={shareInputRef}
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-l-lg bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-slate-100"
              />
              <button
                onClick={copyShareUrl}
                className="px-4 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition-colors"
              >
                Copy
              </button>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setShowShareModal(false)}
                className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
