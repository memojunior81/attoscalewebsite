export interface Database {
  public: {
    Tables: {
      contacts: {
        Row: {
          id: string
          created_at: string
          name: string
          organisation: string | null
          email: string
          phone: string | null
          service_interest: string | null
          message: string
          status: 'new' | 'read' | 'replied'
        }
        Insert: {
          name: string
          organisation?: string | null
          email: string
          phone?: string | null
          service_interest?: string | null
          message: string
          status?: 'new'
        }
      }
      newsletter_subscribers: {
        Row: {
          id: string
          created_at: string
          email: string
          active: boolean
        }
        Insert: {
          email: string
          active?: boolean
        }
      }
      ai_conversations: {
        Row: {
          id: string
          created_at: string
          user_id: string | null
          session_id: string
          messages: JsonMessage[]
          context: Record<string, unknown> | null
        }
        Insert: {
          user_id?: string | null
          session_id: string
          messages: JsonMessage[]
          context?: Record<string, unknown> | null
        }
      }
      analytics_events: {
        Row: {
          id: string
          created_at: string
          event_name: string
          properties: Record<string, unknown> | null
          page_url: string | null
          session_id: string | null
          user_id: string | null
        }
        Insert: {
          event_name: string
          properties?: Record<string, unknown> | null
          page_url?: string | null
          session_id?: string | null
          user_id?: string | null
        }
      }
      support_tickets: {
        Row: {
          id: string
          created_at: string
          user_id: string | null
          subject: string
          description: string
          priority: 'low' | 'medium' | 'high' | 'critical'
          status: 'open' | 'in_progress' | 'resolved' | 'closed'
        }
        Insert: {
          user_id?: string | null
          subject: string
          description: string
          priority?: 'low' | 'medium' | 'high'
          status?: 'open'
        }
      }
    }
  }
}

interface JsonMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string
}
