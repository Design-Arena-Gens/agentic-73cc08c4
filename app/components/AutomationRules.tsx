'use client'

import { useState } from 'react'

interface Automation {
  id: number
  name: string
  trigger: string
  action: string
  enabled: boolean
  description: string
}

interface AutomationRulesProps {
  automations: Automation[]
  onAddAutomation: (automation: Omit<Automation, 'id' | 'enabled'>) => void
  onToggleAutomation: (id: number) => void
  onDeleteAutomation: (id: number) => void
}

export default function AutomationRules({
  automations,
  onAddAutomation,
  onToggleAutomation,
  onDeleteAutomation
}: AutomationRulesProps) {
  const [showAddModal, setShowAddModal] = useState(false)
  const [newAutomation, setNewAutomation] = useState({
    name: '',
    trigger: 'event-start',
    action: 'send-whatsapp',
    description: '',
    settings: {
      reminderTime: '15',
      message: ''
    }
  })

  const handleAddAutomation = () => {
    if (newAutomation.name && newAutomation.settings.message) {
      onAddAutomation({
        name: newAutomation.name,
        trigger: newAutomation.trigger,
        action: newAutomation.action,
        description: newAutomation.description || getDefaultDescription()
      })
      setNewAutomation({
        name: '',
        trigger: 'event-start',
        action: 'send-whatsapp',
        description: '',
        settings: {
          reminderTime: '15',
          message: ''
        }
      })
      setShowAddModal(false)
    }
  }

  const getDefaultDescription = () => {
    const triggerText = triggers.find(t => t.value === newAutomation.trigger)?.label || ''
    const actionText = actions.find(a => a.value === newAutomation.action)?.label || ''
    return `${triggerText} → ${actionText}`
  }

  const triggers = [
    { value: 'event-start', label: 'Event starts', icon: '🎯' },
    { value: 'event-before', label: 'Before event', icon: '⏰' },
    { value: 'event-end', label: 'Event ends', icon: '✅' },
    { value: 'daily', label: 'Daily at specific time', icon: '📅' },
    { value: 'new-event', label: 'New event created', icon: '➕' },
  ]

  const actions = [
    { value: 'send-whatsapp', label: 'Send WhatsApp message', icon: '💬' },
    { value: 'send-email', label: 'Send email', icon: '📧' },
    { value: 'create-event', label: 'Create calendar event', icon: '📆' },
    { value: 'webhook', label: 'Trigger webhook', icon: '🔗' },
  ]

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Automation Rules</h3>
          <p className="text-sm text-gray-500 mt-1">Create intelligent workflows between calendar and WhatsApp</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span className="font-medium">New Rule</span>
        </button>
      </div>

      {/* Automation List */}
      {automations.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          </svg>
          <p className="mt-2 text-sm text-gray-500">No automation rules yet</p>
          <p className="text-xs text-gray-400 mt-1">Create your first rule to start automating</p>
        </div>
      ) : (
        <div className="space-y-4">
          {automations.map((automation) => (
            <div
              key={automation.id}
              className={`p-5 bg-white border rounded-lg transition-all ${
                automation.enabled
                  ? 'border-blue-200 shadow-sm hover:shadow-md'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <button
                      onClick={() => onToggleAutomation(automation.id)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        automation.enabled ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          automation.enabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                    <h4 className={`font-semibold ${
                      automation.enabled ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {automation.name}
                    </h4>
                    {automation.enabled && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    )}
                  </div>
                  <p className={`text-sm ${
                    automation.enabled ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {automation.description}
                  </p>
                  <div className="mt-3 flex items-center space-x-4 text-xs">
                    <span className={`inline-flex items-center ${
                      automation.enabled ? 'text-blue-600' : 'text-gray-400'
                    }`}>
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Trigger: {triggers.find(t => t.value === automation.trigger)?.label || automation.trigger}
                    </span>
                    <span className={`inline-flex items-center ${
                      automation.enabled ? 'text-purple-600' : 'text-gray-400'
                    }`}>
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Action: {actions.find(a => a.value === automation.action)?.label || automation.action}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => onDeleteAutomation(automation.id)}
                  className="ml-4 p-2 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Popular Automation Templates */}
      <div className="mt-8">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Popular Templates</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              name: 'Meeting Reminder',
              trigger: 'event-before',
              action: 'send-whatsapp',
              description: 'Send WhatsApp reminder 15 minutes before each meeting',
              icon: '⏰'
            },
            {
              name: 'Daily Summary',
              trigger: 'daily',
              action: 'send-whatsapp',
              description: 'Send daily schedule summary every morning at 8 AM',
              icon: '📅'
            },
            {
              name: 'Event Confirmation',
              trigger: 'new-event',
              action: 'send-whatsapp',
              description: 'Send confirmation message when new event is created',
              icon: '✅'
            },
            {
              name: 'Follow-up Message',
              trigger: 'event-end',
              action: 'send-whatsapp',
              description: 'Send follow-up message when meeting ends',
              icon: '💬'
            },
          ].map((template, index) => (
            <button
              key={index}
              onClick={() => {
                setNewAutomation({
                  ...newAutomation,
                  name: template.name,
                  trigger: template.trigger,
                  action: template.action,
                  description: template.description
                })
                setShowAddModal(true)
              }}
              className="text-left p-4 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="flex items-start space-x-3">
                <span className="text-2xl">{template.icon}</span>
                <div className="flex-1">
                  <h5 className="font-semibold text-gray-900 mb-1">{template.name}</h5>
                  <p className="text-xs text-gray-600">{template.description}</p>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Add Automation Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Create Automation Rule</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rule Name</label>
                <input
                  type="text"
                  value={newAutomation.name}
                  onChange={(e) => setNewAutomation({ ...newAutomation, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Morning Meeting Reminder"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  When should this automation trigger?
                </label>
                <div className="space-y-2">
                  {triggers.map((trigger) => (
                    <label
                      key={trigger.value}
                      className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                        newAutomation.trigger === trigger.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="trigger"
                        value={trigger.value}
                        checked={newAutomation.trigger === trigger.value}
                        onChange={(e) => setNewAutomation({ ...newAutomation, trigger: e.target.value })}
                        className="mr-3"
                      />
                      <span className="mr-2">{trigger.icon}</span>
                      <span className="font-medium text-gray-900">{trigger.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {newAutomation.trigger === 'event-before' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    How many minutes before?
                  </label>
                  <select
                    value={newAutomation.settings.reminderTime}
                    onChange={(e) => setNewAutomation({
                      ...newAutomation,
                      settings: { ...newAutomation.settings, reminderTime: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="5">5 minutes</option>
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What action should be taken?
                </label>
                <div className="space-y-2">
                  {actions.map((action) => (
                    <label
                      key={action.value}
                      className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                        newAutomation.action === action.value
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="action"
                        value={action.value}
                        checked={newAutomation.action === action.value}
                        onChange={(e) => setNewAutomation({ ...newAutomation, action: e.target.value })}
                        className="mr-3"
                      />
                      <span className="mr-2">{action.icon}</span>
                      <span className="font-medium text-gray-900">{action.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {newAutomation.action === 'send-whatsapp' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message Template
                  </label>
                  <textarea
                    value={newAutomation.settings.message}
                    onChange={(e) => setNewAutomation({
                      ...newAutomation,
                      settings: { ...newAutomation.settings, message: e.target.value }
                    })}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your meeting '{event_title}' starts in {time_until}. Location: {event_location}"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Use variables: {'{event_title}'}, {'{event_time}'}, {'{time_until}'}, {'{event_location}'}
                  </p>
                </div>
              )}

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handleAddAutomation}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all font-medium"
                >
                  Create Automation
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
