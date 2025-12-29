

import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import StatsCard from '../components/StatsCard'
import ProfilePanel from '../components/ProfilePanel'
import BulkLeads from './BulkLeads'
import AddAgent from './AddAgent'
import ImportHistory from './ImportHistory'

function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [activeMenu, setActiveMenu] = useState('dashboard')

  // Listen for profile open event
  useEffect(() => {
    const handleOpenProfile = () => setShowProfile(true)
    window.addEventListener('openProfile', handleOpenProfile)
    return () => window.removeEventListener('openProfile', handleOpenProfile)
  }, [])

  // Stats data
  const stats = [
    {
      title: 'Total Leads',
      value: '1,234',
      icon:
        'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2',
      color: 'orange',
    },
    {
      title: 'Active Agents',
      value: '48',
      icon:
        'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0',
      color: 'blue',
    },
    {
      title: 'Colleges Listed',
      value: '156',
      icon:
        'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16',
      color: 'green',
    },
    {
      title: 'Courses Available',
      value: '892',
      icon:
        'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5',
      color: 'purple',
    },
  ]

  const getPageTitle = () => {
    const titles = {
      dashboard: 'Dashboard',
      'bulk-leads': 'Bulk Leads',
      'add-agent': 'Create Agent Account',
      'import-history': 'Import & Export History',
      settings: 'Settings',
    }
    return titles[activeMenu] || 'Dashboard'
  }

  return (
    <div className="min-h-screen bg-gray-50 flex w-full overflow-x-hidden">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        setShowProfile={setShowProfile}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-64">
        {/* Header */}
        <Header
          pageTitle={getPageTitle()}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">

          {/* DASHBOARD */}
          {activeMenu === 'dashboard' && (
            <>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900">
                  Welcome back to Career Mantra
                </h2>
                <p className="text-gray-600">
                  Here’s what’s happening today.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, i) => (
                  <StatsCard key={i} {...stat} />
                ))}
              </div>

              <div className="bg-white p-6 rounded-xl shadow border">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="flex flex-wrap gap-4">
                  <button className="px-6 py-3 bg-orange-600 text-white rounded-lg">
                    Add New Lead
                  </button>

                  <button
                    className="px-6 py-3 border-2 border-orange-600 text-orange-600 rounded-lg"
                    onClick={() => setActiveMenu('bulk-leads')}
                  >
                    Import Leads
                  </button>

                  <button
                    className="px-6 py-3 border-2 border-orange-600 text-orange-600 rounded-lg"
                    onClick={() => setActiveMenu('add-agent')}
                  >
                    Add Agent
                  </button>
                </div>
              </div>
            </>
          )}

          {/* BULK LEADS */}
          {activeMenu === 'bulk-leads' && <BulkLeads />}

          {/* ADD AGENT → CREATE ACCOUNT */}
          {activeMenu === 'add-agent' && <AddAgent />}

          {/* IMPORT & EXPORT HISTORY */}
          {activeMenu === 'import-history' && <ImportHistory />}

          {/* OTHER PAGES */}
          {activeMenu !== 'dashboard' &&
            activeMenu !== 'bulk-leads' &&
            activeMenu !== 'add-agent' &&
            activeMenu !== 'import-history' && (
              <div className="bg-white p-10 rounded-xl shadow text-center">
                <h3 className="text-xl font-semibold">
                  {getPageTitle()}
                </h3>
                <p className="text-gray-500 mt-2">
                  This page is under development
                </p>
              </div>
            )}
        </main>
      </div>

      {/* Profile Panel */}
      <ProfilePanel
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
      />
    </div>
  )
}

export default Dashboard
