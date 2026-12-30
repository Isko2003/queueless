export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          blocks_until: string
          business_id: string
          created_at: string
          customer_id: string
          customer_notes: string | null
          ends_at: string
          id: string
          service_id: string
          starts_at: string
          status: Database["public"]["Enums"]["appointment_status"]
          status_reason: string | null
          total_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blocks_until: string
          business_id: string
          created_at?: string
          customer_id: string
          customer_notes?: string | null
          ends_at: string
          id?: string
          service_id: string
          starts_at: string
          status?: Database["public"]["Enums"]["appointment_status"]
          status_reason?: string | null
          total_price: number
          updated_at?: string
        }
        Update: {
          blocks_until?: string
          business_id?: string
          created_at?: string
          customer_id?: string
          customer_notes?: string | null
          ends_at?: string
          id?: string
          service_id?: string
          starts_at?: string
          status?: Database["public"]["Enums"]["appointment_status"]
          status_reason?: string | null
          total_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_service_fkey"
            columns: ["service_id", "business_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id", "business_id"]
          },
        ]
      }
      blocked_periods: {
        Row: {
          business_id: string
          created_at: string
          ends_at: string
          id: string
          reason: string | null
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          ends_at: string
          id?: string
          reason?: string | null
          starts_at: string
        }
        Update: {
          business_id?: string
          created_at?: string
          ends_at?: string
          id?: string
          reason?: string | null
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "blocked_periods_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      business_breaks: {
        Row: {
          business_id: string
          day_of_week: number
          end_time: string
          id: string
          start_time: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          day_of_week: number
          end_time: string
          id?: string
          start_time: string
        }
        Update: {
          business_id?: string
          day_of_week?: number
          end_time?: string
          id?: string
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_breaks_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      businesses: {
        Row: {
          address: string | null
          auto_confirm: boolean
          buffer_minutes: number
          cancellation_notice_hours: number
          category_id: string
          city: string | null
          country: string
          cover_image_url: string | null
          created_at: string
          description: string | null
          email: string | null
          id: string
          is_active: boolean
          is_demo: boolean
          logo_url: string | null
          name: string
          owner_id: string
          phone: string | null
          rating_avg: number | null
          rating_count: number
          slot_interval_minutes: number
          slug: string
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          auto_confirm?: boolean
          buffer_minutes?: number
          cancellation_notice_hours?: number
          category_id: string
          city?: string | null
          country?: string
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          is_demo?: boolean
          logo_url?: string | null
          name: string
          owner_id: string
          phone?: string | null
          rating_avg?: number | null
          rating_count?: number
          slot_interval_minutes?: number
          slug: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          auto_confirm?: boolean
          buffer_minutes?: number
          cancellation_notice_hours?: number
          category_id?: string
          city?: string | null
          country?: string
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          is_demo?: boolean
          logo_url?: string | null
          name?: string
          owner_id?: string
          phone?: string | null
          rating_avg?: number | null
          rating_count?: number
          slot_interval_minutes?: number
          slug?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "businesses_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "businesses_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          description: string | null
          id: string
          name: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          description?: string | null
          id?: string
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      notifications: {
        Row: {
          appointment_id: string | null
          created_at: string
          email_attempts: number
          email_claimed_at: string | null
          emailed_at: string | null
          id: string
          is_read: boolean
          message: string
          remind_for: string | null
          title: string
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
          waiting_list_id: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          created_at?: string
          email_attempts?: number
          email_claimed_at?: string | null
          emailed_at?: string | null
          id?: string
          is_read?: boolean
          message: string
          remind_for?: string | null
          title: string
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
          waiting_list_id?: string | null
        }
        Update: {
          appointment_id?: string | null
          created_at?: string
          email_attempts?: number
          email_claimed_at?: string | null
          emailed_at?: string | null
          id?: string
          is_read?: boolean
          message?: string
          remind_for?: string | null
          title?: string
          type?: Database["public"]["Enums"]["notification_type"]
          user_id?: string
          waiting_list_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_waiting_list_id_fkey"
            columns: ["waiting_list_id"]
            isOneToOne: false
            referencedRelation: "waiting_list"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          appointment_id: string
          business_id: string
          comment: string | null
          created_at: string
          customer_id: string
          id: string
          rating: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          appointment_id: string
          business_id: string
          comment?: string | null
          created_at?: string
          customer_id: string
          id?: string
          rating: number
          updated_at?: string
        }
        Update: {
          appointment_id?: string
          business_id?: string
          comment?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          rating?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: true
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          business_id: string
          created_at: string
          description: string | null
          duration_minutes: number
          id: string
          is_active: boolean
          name: string
          price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          description?: string | null
          duration_minutes: number
          id?: string
          is_active?: boolean
          name: string
          price: number
          updated_at?: string
        }
        Update: {
          business_id?: string
          created_at?: string
          description?: string | null
          duration_minutes?: number
          id?: string
          is_active?: boolean
          name?: string
          price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "services_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      waiting_list: {
        Row: {
          business_id: string
          created_at: string
          customer_id: string
          id: string
          notified_at: string | null
          preferred_date: string
          preferred_end_time: string
          preferred_start_time: string
          service_id: string
          status: Database["public"]["Enums"]["waiting_list_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          customer_id: string
          id?: string
          notified_at?: string | null
          preferred_date: string
          preferred_end_time: string
          preferred_start_time: string
          service_id: string
          status?: Database["public"]["Enums"]["waiting_list_status"]
          updated_at?: string
        }
        Update: {
          business_id?: string
          created_at?: string
          customer_id?: string
          id?: string
          notified_at?: string | null
          preferred_date?: string
          preferred_end_time?: string
          preferred_start_time?: string
          service_id?: string
          status?: Database["public"]["Enums"]["waiting_list_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "waiting_list_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "waiting_list_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "waiting_list_service_fkey"
            columns: ["service_id", "business_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id", "business_id"]
          },
        ]
      }
      working_hours: {
        Row: {
          business_id: string
          closing_time: string | null
          day_of_week: number
          id: string
          is_closed: boolean
          opening_time: string | null
        }
        ComputedFields: never
        Insert: {
          business_id: string
          closing_time?: string | null
          day_of_week: number
          id?: string
          is_closed?: boolean
          opening_time?: string | null
        }
        Update: {
          business_id?: string
          closing_time?: string | null
          day_of_week?: number
          id?: string
          is_closed?: boolean
          opening_time?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "working_hours_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_blocked_period: {
        Args: {
          p_business_id: string
          p_ends_local: string
          p_reason?: string
          p_starts_local: string
        }
        Returns: undefined
      }
      cancel_appointment: {
        Args: { p_appointment_id: string }
        Returns: undefined
      }
      claim_pending_emails: {
        Args: { p_limit?: number }
        Returns: {
          email: string
          id: string
          message: string
          title: string
        }[]
      }
      create_appointment: {
        Args: { p_notes?: string; p_service_id: string; p_starts_at: string }
        Returns: string
      }
      create_review: {
        Args: { p_appointment_id: string; p_comment?: string; p_rating: number }
        Returns: undefined
      }
      expire_pending_appointments: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      expire_waiting_entries: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      get_available_slots: {
        Args: {
          p_date: string
          p_exclude_appointment_id?: string
          p_service_id: string
        }
        Returns: {
          ends_at: string
          starts_at: string
        }[]
      }
      get_business_analytics: {
        Args: { p_business_id: string; p_days?: number }
        Returns: Json
      }
      get_business_reviews: {
        Args: { p_business_id: string; p_limit?: number }
        Returns: {
          average: number
          comment: string
          created_at: string
          id: string
          rating: number
          reviewer: string
          total: number
        }[]
      }
      has_booked_business: { Args: { p_business_id: string }; Returns: boolean }
      has_booked_service: { Args: { p_service_id: string }; Returns: boolean }
      mark_email_sent: { Args: { p_id: string }; Returns: undefined }
      notify_waiting_list: {
        Args: {
          p_business_id: string
          p_from: string
          p_skip_customer: string
          p_to: string
        }
        Returns: undefined
      }
      owns_business: { Args: { target_business_id: string }; Returns: boolean }
      reschedule_appointment: {
        Args: { p_appointment_id: string; p_starts_at: string }
        Returns: undefined
      }
      run_maintenance: { Args: Record<PropertyKey, never>; Returns: undefined }
      save_working_hours: {
        Args: { p_business_id: string; p_days: Json }
        Returns: undefined
      }
      search_businesses: {
        Args: {
          p_category_slug?: string
          p_limit?: number
          p_location?: string
          p_min_rating?: number
          p_offset?: number
          p_query?: string
          p_sort?: string
        }
        Returns: {
          address: string
          category_name: string
          category_slug: string
          city: string
          cover_image_url: string
          created_at: string
          description: string
          id: string
          is_demo: boolean
          logo_url: string
          name: string
          rating_avg: number
          rating_count: number
          slug: string
          total_count: number
        }[]
      }
      send_appointment_reminders: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      set_appointment_status: {
        Args: {
          p_appointment_id: string
          p_reason?: string
          p_status: Database["public"]["Enums"]["appointment_status"]
        }
        Returns: undefined
      }
    }
    Enums: {
      appointment_status:
        | "pending"
        | "confirmed"
        | "cancelled"
        | "completed"
        | "rejected"
      notification_type:
        | "booking_requested"
        | "booking_confirmed"
        | "booking_cancelled"
        | "booking_rejected"
        | "booking_rescheduled"
        | "waiting_list_slot_available"
        | "appointment_reminder"
      user_role: "customer" | "business_owner"
      waiting_list_status:
        | "active"
        | "notified"
        | "booked"
        | "cancelled"
        | "expired"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      appointment_status: [
        "pending",
        "confirmed",
        "cancelled",
        "completed",
        "rejected",
      ],
      notification_type: [
        "booking_requested",
        "booking_confirmed",
        "booking_cancelled",
        "booking_rejected",
        "booking_rescheduled",
        "waiting_list_slot_available",
        "appointment_reminder",
      ],
      user_role: ["customer", "business_owner"],
      waiting_list_status: [
        "active",
        "notified",
        "booked",
        "cancelled",
        "expired",
      ],
    },
  },
} as const
