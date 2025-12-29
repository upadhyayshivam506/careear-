import { useState } from 'react'
import ExcelUploadModal from '../components/ExcelUploadModal'
import ColumnMappingModal from '../components/ColumnMappingModal'
import FilterPanel from '../components/FilterPanel'

function BulkLeads() {
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showMappingModal, setShowMappingModal] = useState(false)
  const [uploadedData, setUploadedData] = useState(null)
  const [columnMapping, setColumnMapping] = useState(null)
  const [leads, setLeads] = useState([])
  const [showFilterPanel, setShowFilterPanel] = useState(false)
  const [filters, setFilters] = useState({
    uploadSource: '',
    uploadDate: '',
    dateFrom: '',
    dateTo: '',
    campaignName: '',
    duplicateStatus: '',
    hasEmail: null,
    phoneValidity: ''
  })
  const [uploadStats, setUploadStats] = useState(null)
  const [uploadedFileName, setUploadedFileName] = useState(null)

  // Save upload history to localStorage
  const saveUploadHistory = (fileName, actionType, status) => {
    const now = new Date()
    const date = now.toISOString().split('T')[0]
    const time = now.toTimeString().split(' ')[0] // HH:MM:SS format
    
    const historyItem = {
      fileName,
      actionType,
      date,
      time,
      status
    }

    // Get existing history from localStorage
    const existingHistory = localStorage.getItem('importExportHistory')
    let history = []
    
    if (existingHistory) {
      try {
        history = JSON.parse(existingHistory)
      } catch (error) {
        console.error('Error parsing history:', error)
        history = []
      }
    }

    // Add new item to history
    history.push(historyItem)

    // Save back to localStorage
    localStorage.setItem('importExportHistory', JSON.stringify(history))
  }

  // Handle file upload
  const handleFileUpload = (data) => {
    setUploadedData(data)
    setUploadedFileName(data.file?.name || 'Unknown File')
    setShowUploadModal(false)
    setShowMappingModal(true)
  }

  // Handle column mapping completion
  const handleMappingComplete = (mapping) => {
    setColumnMapping(mapping)
    setShowMappingModal(false)
    
    // Process the data
    processLeads(mapping)
  }

  // Process leads from Excel data
  const processLeads = (mapping) => {
    if (!uploadedData || !mapping) return

    const processedLeads = uploadedData.rows.map((row, index) => {
      const getValue = (fieldKey) => {
        const mappedColumn = mapping[fieldKey]
        if (!mappedColumn) return ''
        const columnIndex = uploadedData.headers.indexOf(mappedColumn)
        return columnIndex >= 0 ? String(row[columnIndex] || '').trim() : ''
      }

      return {
        id: index + 1,
        contactName: getValue('contactName'),
        primaryContactNumber: getValue('primaryContactNumber'),
        alternateContactNumber: getValue('alternateContactNumber'),
        emailAddress: getValue('emailAddress'),
        uploadSource: 'Excel Upload',
        uploadDate: new Date().toISOString(),
        isDuplicate: false,
        isValid: true
      }
    })

    // Validate leads
    const validatedLeads = validateLeads(processedLeads)
    setLeads(validatedLeads)
    
    // Save leads (simulate API call)
    saveLeads(validatedLeads)
  }

  // Validate leads
  const validateLeads = (leadsData) => {
    const phoneRegex = /^[0-9]{10}$/
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const seenPhones = new Set()
    
    return leadsData.map(lead => {
      const isValid = phoneRegex.test(lead.primaryContactNumber.replace(/\D/g, ''))
      const hasEmail = lead.emailAddress && emailRegex.test(lead.emailAddress)
      const isDuplicate = seenPhones.has(lead.primaryContactNumber)
      
      if (!isDuplicate) {
        seenPhones.add(lead.primaryContactNumber)
      }

      return {
        ...lead,
        isValid,
        hasEmail,
        isDuplicate,
        primaryContactNumber: lead.primaryContactNumber.replace(/\D/g, '')
      }
    })
  }

  // Save leads (simulate API call)
  const saveLeads = async (validatedLeads) => {
    // Simulate API call
    const successCount = validatedLeads.filter(l => l.isValid && !l.isDuplicate).length
    const errorCount = validatedLeads.length - successCount
    
    setUploadStats({
      success: successCount,
      errors: errorCount,
      total: validatedLeads.length
    })

    // Save upload history to localStorage
    const status = successCount > 0 ? 'Success' : 'Failed'
    if (uploadedFileName) {
      saveUploadHistory(uploadedFileName, 'Import', status)
    }

    // Auto-enable filter panel after successful upload
    if (successCount > 0) {
      setShowFilterPanel(true)
      setFilters(prev => ({
        ...prev,
        uploadSource: 'Excel Upload',
        uploadDate: 'Today'
      }))
    }
  }

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  // Clear all filters
  const handleClearFilters = () => {
    setFilters({
      uploadSource: 'Excel Upload',
      uploadDate: '',
      dateFrom: '',
      dateTo: '',
      campaignName: '',
      duplicateStatus: '',
      hasEmail: null,
      phoneValidity: ''
    })
  }

  // Apply filters to leads
  const getFilteredLeads = () => {
    let filtered = [...leads]

    // Upload source filter
    if (filters.uploadSource) {
      filtered = filtered.filter(l => l.uploadSource === filters.uploadSource)
    }

    // Date filter
    if (filters.uploadDate === 'Today') {
      const today = new Date().toISOString().split('T')[0]
      filtered = filtered.filter(l => l.uploadDate.split('T')[0] === today)
    } else if (filters.uploadDate === 'Last 7 days') {
      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
      filtered = filtered.filter(l => new Date(l.uploadDate) >= sevenDaysAgo)
    } else if (filters.uploadDate === 'Custom' && filters.dateFrom && filters.dateTo) {
      filtered = filtered.filter(l => {
        const uploadDate = l.uploadDate.split('T')[0]
        return uploadDate >= filters.dateFrom && uploadDate <= filters.dateTo
      })
    }

    // Campaign name filter
    if (filters.campaignName) {
      // Would filter by campaign name if that field exists
    }

    // Duplicate filter
    if (filters.duplicateStatus === 'duplicate') {
      filtered = filtered.filter(l => l.isDuplicate)
    } else if (filters.duplicateStatus === 'non-duplicate') {
      filtered = filtered.filter(l => !l.isDuplicate)
    }

    // Email filter
    if (filters.hasEmail === true) {
      filtered = filtered.filter(l => l.hasEmail)
    } else if (filters.hasEmail === false) {
      filtered = filtered.filter(l => !l.hasEmail)
    }

    // Phone validity filter
    if (filters.phoneValidity === 'valid') {
      filtered = filtered.filter(l => l.isValid)
    } else if (filters.phoneValidity === 'invalid') {
      filtered = filtered.filter(l => !l.isValid)
    }

    return filtered
  }

  const filteredLeads = getFilteredLeads()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Bulk Leads</h2>
          <p className="text-gray-600 mt-1">Upload and manage leads in bulk</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center justify-center px-6 py-3 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Upload Excel
        </button>
      </div>

      {/* Upload Stats */}
      {uploadStats && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Summary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-green-800 mb-1">Successful</p>
              <p className="text-2xl font-bold text-green-900">{uploadStats.success}</p>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <p className="text-sm text-red-800 mb-1">Errors</p>
              <p className="text-2xl font-bold text-red-900">{uploadStats.errors}</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-blue-800 mb-1">Total</p>
              <p className="text-2xl font-bold text-blue-900">{uploadStats.total}</p>
            </div>
          </div>
        </div>
      )}

      {/* Filter Panel */}
      {showFilterPanel && (
        <FilterPanel
          isVisible={showFilterPanel}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />
      )}

      {/* Leads Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Leads ({filteredLeads.length})
          </h3>
        </div>
        
        {filteredLeads.length === 0 ? (
          <div className="p-12 text-center">
            <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-gray-600">No leads found</p>
            {leads.length === 0 && (
              <button
                onClick={() => setShowUploadModal(true)}
                className="mt-4 text-orange-600 hover:text-orange-700 font-medium"
              >
                Upload your first Excel file
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Primary Number</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {lead.contactName || '-'}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {lead.primaryContactNumber}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {lead.emailAddress || '-'}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex flex-wrap gap-1">
                        {lead.isDuplicate && (
                          <span className="inline-flex px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded">
                            Duplicate
                          </span>
                        )}
                        {!lead.isValid && (
                          <span className="inline-flex px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded">
                            Invalid
                          </span>
                        )}
                        {lead.isValid && !lead.isDuplicate && (
                          <span className="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">
                            Valid
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      <ExcelUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onFileUpload={handleFileUpload}
      />

      <ColumnMappingModal
        isOpen={showMappingModal}
        onClose={() => setShowMappingModal(false)}
        headers={uploadedData?.headers || []}
        onMappingComplete={handleMappingComplete}
      />
    </div>
  )
}

export default BulkLeads






