'use client'

import { useState } from 'react'

interface Message {
  id: number
  to: string
  message: string
  timestamp: string
  status: 'sent' | 'pending' | 'failed'
}

export default function WhatsAppPanel() {
  const [messages, setMessages] = useState<Message[]>([])
  const [phoneNumber, setPhoneNumber] = useState('')
  const [messageText, setMessageText] = useState('')
  const [sending, setSending] = useState(false)
  const [showQR, setShowQR] = useState(false)

  const handleSendMessage = async () => {
    if (!phoneNumber || !messageText) return

    setSending(true)

    // Simulate sending message
    const newMessage: Message = {
      id: Date.now(),
      to: phoneNumber,
      message: messageText,
      timestamp: new Date().toISOString(),
      status: 'pending'
    }

    setMessages([newMessage, ...messages])

    // Simulate API call
    setTimeout(() => {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === newMessage.id
            ? { ...msg, status: 'sent' as const }
            : msg
        )
      )
      setSending(false)
      setPhoneNumber('')
      setMessageText('')
    }, 1500)
  }

  const formatPhoneNumber = (phone: string) => {
    // Remove non-numeric characters
    const cleaned = phone.replace(/\D/g, '')

    // Format as +1 (XXX) XXX-XXXX
    if (cleaned.length <= 3) return cleaned
    if (cleaned.length <= 6) return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`
  }

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Send Message Panel */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">Send WhatsApp Message</h3>
            <button
              onClick={() => setShowQR(!showQR)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {showQR ? 'Hide' : 'Show'} Setup
            </button>
          </div>

          {showQR && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <h4 className="font-semibold text-blue-900 mb-2">WhatsApp Integration Setup</h4>
                  <p className="text-sm text-blue-800 mb-3">
                    To enable WhatsApp messaging, you need to:
                  </p>
                  <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
                    <li>Sign up for Twilio WhatsApp API or WhatsApp Business API</li>
                    <li>Get your API credentials</li>
                    <li>Add credentials to environment variables</li>
                    <li>Configure webhook endpoints</li>
                  </ol>
                  <div className="mt-3 p-3 bg-white rounded border border-blue-200">
                    <p className="text-xs font-mono text-gray-700">
                      TWILIO_ACCOUNT_SID=your_account_sid<br/>
                      TWILIO_AUTH_TOKEN=your_auth_token<br/>
                      TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+1 234 567 8900"
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">Include country code (e.g., +1 for US)</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                rows={6}
                placeholder="Type your WhatsApp message here..."
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="mt-2 flex justify-between items-center">
                <p className="text-xs text-gray-500">
                  {messageText.length} characters
                </p>
              </div>
            </div>

            <button
              onClick={handleSendMessage}
              disabled={sending || !phoneNumber || !messageText}
              className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {sending ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Templates */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Templates</h4>
            <div className="space-y-2">
              {[
                { label: 'Meeting Reminder', text: 'Hi! This is a reminder about our meeting scheduled for today at {time}. Looking forward to connecting!' },
                { label: 'Thank You', text: 'Thank you for your time today! Please let me know if you have any questions.' },
                { label: 'Follow Up', text: 'Following up on our previous conversation. Do you have any updates?' },
              ].map((template) => (
                <button
                  key={template.label}
                  onClick={() => setMessageText(template.text)}
                  className="w-full text-left px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-sm"
                >
                  <span className="font-medium text-gray-900">{template.label}</span>
                  <p className="text-xs text-gray-600 mt-1 truncate">{template.text}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Message History */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Message History</h3>

          {messages.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <p className="mt-2 text-sm text-gray-500">No messages sent yet</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="font-medium text-gray-900">{msg.to}</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      msg.status === 'sent' ? 'bg-green-100 text-green-800' :
                      msg.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {msg.status === 'sent' ? '✓ Sent' :
                       msg.status === 'pending' ? '⏳ Pending' :
                       '✗ Failed'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{msg.message}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(msg.timestamp).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
