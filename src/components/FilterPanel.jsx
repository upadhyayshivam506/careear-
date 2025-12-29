import { useState } from 'react'

function FilterPanel({ isVisible, filters, onFilterChange, onClearFilters }) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  if (!isVisible) return null

  return (
    <div className={`bg-white border border-gray-200 rounded-xl shadow-sm transition-all duration-300 ${isCollapsed ? 'h-auto' : ''}`}>
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              <svg
                className={`w-5 h-5 transform transition-transform ${isCollapsed ? '' : 'rotate-180'}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {!isCollapsed && (
        <div className="p-4 space-y-4">
          {/* Applied Filters Chips */}
          {Object.values(filters).some(f => f !== '' && f !== null) && (
            <div className="flex flex-wrap gap-2 mb-4">
              {filters.uploadSource && (
                <span className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                  Source: {filters.uploadSource}
                  <button
                    onClick={() => onFilterChange('uploadSource', '')}
                    className="ml-2 text-orange-600 hover:text-orange-800"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.uploadDate && (
                <span className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                  Date: {filters.uploadDate}
                  <button
                    onClick={() => onFilterChange('uploadDate', '')}
                    className="ml-2 text-orange-600 hover:text-orange-800"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.hasEmail !== null && (
                <span className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                  Email: {filters.hasEmail ? 'Has Email' : 'No Email'}
                  <button
                    onClick={() => onFilterChange('hasEmail', null)}
                    className="ml-2 text-orange-600 hover:text-orange-800"
                  >
                    ×
                  </button>
                </span>
              )}
              <button
                onClick={onClearFilters}
                className="text-sm text-orange-600 hover:text-orange-800 font-medium"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Upload Source */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Upload Source</label>
            <select
              value={filters.uploadSource || ''}
              onChange={(e) => onFilterChange('uploadSource', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">All Sources</option>
              <option value="Excel Upload">Excel Upload</option>
            </select>
          </div>

          {/* Upload Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Upload Date</label>
            <select
              value={filters.uploadDate || ''}
              onChange={(e) => onFilterChange('uploadDate', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">All Dates</option>
              <option value="Today">Today</option>
              <option value="Last 7 days">Last 7 days</option>
              <option value="Custom">Custom</option>
            </select>
          </div>

          {/* Custom Date Range */}
          {filters.uploadDate === 'Custom' && (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">From</label>
                <input
                  type="date"
                  value={filters.dateFrom || ''}
                  onChange={(e) => onFilterChange('dateFrom', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">To</label>
                <input
                  type="date"
                  value={filters.dateTo || ''}
                  onChange={(e) => onFilterChange('dateTo', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* Campaign Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Name</label>
            <input
              type="text"
              value={filters.campaignName || ''}
              onChange={(e) => onFilterChange('campaignName', e.target.value)}
              placeholder="Enter campaign name..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>

          {/* Duplicate Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Duplicate Status</label>
            <select
              value={filters.duplicateStatus || ''}
              onChange={(e) => onFilterChange('duplicateStatus', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">All</option>
              <option value="duplicate">Duplicate</option>
              <option value="non-duplicate">Non-duplicate</option>
            </select>
          </div>

          {/* Email Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Status</label>
            <select
              value={filters.hasEmail === null ? '' : filters.hasEmail ? 'yes' : 'no'}
              onChange={(e) => onFilterChange('hasEmail', e.target.value === '' ? null : e.target.value === 'yes')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">All</option>
              <option value="yes">Has Email</option>
              <option value="no">No Email</option>
            </select>
          </div>

          {/* Phone Validity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number Validity</label>
            <select
              value={filters.phoneValidity || ''}
              onChange={(e) => onFilterChange('phoneValidity', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">All</option>
              <option value="valid">Valid</option>
              <option value="invalid">Invalid</option>
            </select>
          </div>
        </div>
      )}
    </div>
  )
}

export default FilterPanel







