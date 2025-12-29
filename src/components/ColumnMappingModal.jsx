import { useState } from 'react'

function ColumnMappingModal({ isOpen, onClose, headers, onMappingComplete }) {
  const [mapping, setMapping] = useState({
    contactName: '',
    primaryContactNumber: '',
    alternateContactNumber: '',
    emailAddress: ''
  })

  const requiredFields = ['primaryContactNumber']
  const allFields = [
    { key: 'contactName', label: 'Contact Name', required: false },
    { key: 'primaryContactNumber', label: 'Primary Contact Number', required: true },
    { key: 'alternateContactNumber', label: 'Alternate Contact Number', required: false },
    { key: 'emailAddress', label: 'Email Address', required: false }
  ]

  const handleMappingChange = (fieldKey, value) => {
    setMapping(prev => ({
      ...prev,
      [fieldKey]: value
    }))
  }

  const isFormValid = () => {
    return requiredFields.every(field => mapping[field] && mapping[field] !== '')
  }

  const handleNext = () => {
    if (isFormValid()) {
      onMappingComplete(mapping)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Map Columns</h2>
              <p className="text-sm text-gray-600 mt-1">Map Excel columns to system fields</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">Note:</span> Fields marked with <span className="text-red-600">*</span> are required.
            </p>
          </div>

          {/* Mapping Fields */}
          <div className="space-y-4">
            {allFields.map(field => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {field.label}
                  {field.required && <span className="text-red-600 ml-1">*</span>}
                </label>
                <select
                  value={mapping[field.key]}
                  onChange={(e) => handleMappingChange(field.key, e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                    field.required && !mapping[field.key]
                      ? 'border-red-300'
                      : 'border-gray-300'
                  }`}
                >
                  <option value="">Select column...</option>
                  {headers.map((header, index) => (
                    <option key={index} value={header}>
                      {header || `Column ${index + 1}`}
                    </option>
                  ))}
                </select>
                {field.required && !mapping[field.key] && (
                  <p className="text-xs text-red-600 mt-1">This field is required</p>
                )}
              </div>
            ))}
          </div>

          {/* Preview Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Excel Columns Found:</span> {headers.length} columns
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleNext}
            disabled={!isFormValid()}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              isFormValid()
                ? 'bg-orange-600 text-white hover:bg-orange-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

export default ColumnMappingModal
