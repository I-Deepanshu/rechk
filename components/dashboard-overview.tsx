import { BarChart2, FileText, AlertTriangle, TrendingUp } from "lucide-react"

export function DashboardOverview() {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 gradient-text">Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6 stagger-animation">
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-gradient-to-r from-blue-50 to-cyan rounded-lg transform hover:scale-105 transition-all duration-300 card-3d">
                <div className="p-2 bg-blue-100 rounded-full text-blue-700 pulse-glow">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Neural Network Applications.pdf</p>
                  <p className="text-xs text-gray-500">Analyzed 3 days ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gradient-to-r from-gray-50 to-light-orange rounded-lg transform hover:scale-105 transition-all duration-300 card-3d">
                <div className="p-2 bg-gray-100 rounded-full text-gray-700">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Blockchain Technology Review.pdf</p>
                  <p className="text-xs text-gray-500">Analyzed 1 week ago</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Upcoming Deadlines</h3>
            <div className="p-4 border border-amber-200 bg-gradient-to-r from-amber-50 to-orange rounded-lg morphing-bg">
              <p className="text-sm text-amber-800">No upcoming deadlines set</p>
              <button className="mt-2 text-xs font-medium text-amber-700 hover:text-amber-900 btn-enhanced">
                + Add a deadline
              </button>
            </div>
          </div>
        </div>

        <div className="stagger-animation">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Analysis Statistics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg transform hover:scale-105 transition-all duration-300 glass">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-full text-blue-700 float-animation">
                  <FileText className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-gray-700">Papers Analyzed</span>
              </div>
              <span className="text-lg font-semibold text-gray-900 gradient-text">5</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-green-50 rounded-lg transform hover:scale-105 transition-all duration-300 glass">
              <div className="flex items-center gap-3">
                <div
                  className="p-2 bg-green-100 rounded-full text-green-700 float-animation"
                  style={{ animationDelay: "1s" }}
                >
                  <TrendingUp className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-gray-700">Avg. Publishability</span>
              </div>
              <span className="text-lg font-semibold text-gray-900 gradient-text">78%</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-red-50 rounded-lg transform hover:scale-105 transition-all duration-300 glass">
              <div className="flex items-center gap-3">
                <div
                  className="p-2 bg-red-100 rounded-full text-red-700 float-animation"
                  style={{ animationDelay: "2s" }}
                >
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-gray-700">Avg. Plagiarism</span>
              </div>
              <span className="text-lg font-semibold text-gray-900 gradient-text">6.2%</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-purple-50 rounded-lg transform hover:scale-105 transition-all duration-300 glass">
              <div className="flex items-center gap-3">
                <div
                  className="p-2 bg-purple-100 rounded-full text-purple-700 float-animation"
                  style={{ animationDelay: "3s" }}
                >
                  <BarChart2 className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-gray-700">Avg. AI Score</span>
              </div>
              <span className="text-lg font-semibold text-gray-900 gradient-text">9.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
