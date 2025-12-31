'use client'

import { useState } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface AIAssistantProps {
  events: any[]
}

export default function AIAssistant({ events }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm your AI automation assistant. I can help you manage your calendar, create WhatsApp automations, and provide insights about your schedule. What would you like to do?",
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages([...messages, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(input, events)
      const assistantMessage: Message = {
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  const generateAIResponse = (query: string, events: any[]): string => {
    const lowerQuery = query.toLowerCase()

    if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
      return "Hello! How can I assist you with your calendar and WhatsApp automations today?"
    }

    if (lowerQuery.includes('event') && (lowerQuery.includes('how many') || lowerQuery.includes('count'))) {
      return `You currently have ${events.length} events in your calendar. ${events.length > 0 ? 'Would you like me to list them or create an automation for them?' : 'Would you like to create your first event?'}`
    }

    if (lowerQuery.includes('today') || lowerQuery.includes("what's on")) {
      const today = new Date().toDateString()
      const todayEvents = events.filter(e => new Date(e.date).toDateString() === today)
      if (todayEvents.length === 0) {
        return "You have no events scheduled for today. Would you like to create one?"
      }
      return `You have ${todayEvents.length} event(s) today: ${todayEvents.map(e => e.title).join(', ')}`
    }

    if (lowerQuery.includes('automat') || lowerQuery.includes('reminder')) {
      return "I can help you set up automations! Here are some options:\n\n1. Send WhatsApp reminders before meetings\n2. Daily schedule summaries\n3. Event confirmation messages\n4. Follow-up messages after meetings\n\nWhich would you like to set up?"
    }

    if (lowerQuery.includes('create') || lowerQuery.includes('add')) {
      if (lowerQuery.includes('event')) {
        return "I can help you create a new calendar event. Please provide:\n- Event title\n- Date and time\n- Description (optional)\n\nOr you can use the Calendar tab to create it directly."
      }
      if (lowerQuery.includes('automation') || lowerQuery.includes('rule')) {
        return "To create an automation rule, go to the Automations tab. I can help you:\n- Set up meeting reminders\n- Schedule daily summaries\n- Create follow-up workflows\n\nWhat type of automation would you like?"
      }
    }

    if (lowerQuery.includes('whatsapp') || lowerQuery.includes('message')) {
      return "For WhatsApp integration, you'll need to:\n\n1. Sign up for Twilio WhatsApp API or WhatsApp Business API\n2. Configure your API credentials\n3. Set up webhook endpoints\n\nOnce configured, you can send messages directly or set up automated workflows. Need help with the setup?"
    }

    if (lowerQuery.includes('help')) {
      return "Here's what I can help you with:\n\n📅 Calendar Management\n- View and create events\n- Get schedule summaries\n- Check availability\n\n💬 WhatsApp Integration\n- Send messages\n- Set up automated reminders\n\n⚙️ Automation Rules\n- Create triggers and actions\n- Manage workflows\n- Schedule automations\n\nWhat would you like to explore?"
    }

    // Default response
    return "I understand you're asking about: \"" + query + "\"\n\nI can help you with:\n- Managing calendar events\n- Creating WhatsApp automations\n- Setting up reminders\n- Analyzing your schedule\n\nCould you please provide more details about what you'd like to do?"
  }

  const quickActions = [
    { label: 'Show today\'s events', query: 'What events do I have today?' },
    { label: 'Create automation', query: 'Help me create an automation rule' },
    { label: 'Event summary', query: 'How many events do I have?' },
    { label: 'WhatsApp setup', query: 'Help me set up WhatsApp integration' },
  ]

  return (
    <div className="p-6 h-[600px] flex flex-col">
      {/* Chat Header */}
      <div className="flex items-center space-x-3 mb-4 pb-4 border-b">
        <div className="relative">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">AI Assistant</h3>
          <p className="text-xs text-gray-500">Always ready to help</p>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.content}</p>
              <p
                className={`text-xs mt-1 ${
                  message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}
              >
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg px-4 py-3">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      {messages.length <= 2 && (
        <div className="mb-3">
          <p className="text-xs text-gray-500 mb-2">Quick actions:</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => {
                  setInput(action.query)
                }}
                className="px-3 py-1.5 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="flex space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask me anything about your calendar or automations..."
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>

      {/* Info Box */}
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start space-x-2">
          <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-blue-800">
            This AI assistant uses simulated responses. For production, integrate with OpenAI, Anthropic, or other AI providers.
          </p>
        </div>
      </div>
    </div>
  )
}
