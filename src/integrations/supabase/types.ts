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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      announcement_recipients: {
        Row: {
          announcement_id: string
          created_at: string
          id: string
          seen_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          announcement_id: string
          created_at?: string
          id?: string
          seen_at?: string | null
          user_id: string
        }
        Update: {
          announcement_id?: string
          created_at?: string
          id?: string
          seen_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcement_recipients_announcement_id_fkey"
            columns: ["announcement_id"]
            isOneToOne: false
            referencedRelation: "announcements"
            referencedColumns: ["id"]
          },
        ]
      }
      announcements: {
        Row: {
          audience: string
          created_at: string
          created_by: string | null
          id: string
          message: string
          recipient_count: number
        }
        ComputedFields: never
        Insert: {
          audience?: string
          created_at?: string
          created_by?: string | null
          id?: string
          message: string
          recipient_count?: number
        }
        Update: {
          audience?: string
          created_at?: string
          created_by?: string | null
          id?: string
          message?: string
          recipient_count?: number
        }
        Relationships: []
      }
      disposable_email_domains: {
        Row: {
          domain: string
        }
        ComputedFields: never
        Insert: {
          domain: string
        }
        Update: {
          domain?: string
        }
        Relationships: []
      }
      family_members: {
        Row: {
          added_at: string
          id: string
          member_id: string
          owner_id: string
          subscription_id: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          id?: string
          member_id: string
          owner_id: string
          subscription_id: string
        }
        Update: {
          added_at?: string
          id?: string
          member_id?: string
          owner_id?: string
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_members_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount_rwf: number
          confirmed_at: string | null
          created_at: string
          id: string
          phone_number: string
          plan: Database["public"]["Enums"]["subscription_plan"]
          status: Database["public"]["Enums"]["payment_status"]
          subscription_id: string | null
          transaction_ref: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_rwf: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          phone_number: string
          plan: Database["public"]["Enums"]["subscription_plan"]
          status?: Database["public"]["Enums"]["payment_status"]
          subscription_id?: string | null
          transaction_ref?: string | null
          user_id: string
        }
        Update: {
          amount_rwf?: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          phone_number?: string
          plan?: Database["public"]["Enums"]["subscription_plan"]
          status?: Database["public"]["Enums"]["payment_status"]
          subscription_id?: string | null
          transaction_ref?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          last_active_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          last_active_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          last_active_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      push_tokens: {
        Row: {
          created_at: string
          id: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          token: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          token?: string
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          max_seats: number
          plan: Database["public"]["Enums"]["subscription_plan"]
          price_rwf: number
          starts_at: string | null
          status: Database["public"]["Enums"]["subscription_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          max_seats?: number
          plan?: Database["public"]["Enums"]["subscription_plan"]
          price_rwf?: number
          starts_at?: string | null
          status?: Database["public"]["Enums"]["subscription_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          max_seats?: number
          plan?: Database["public"]["Enums"]["subscription_plan"]
          price_rwf?: number
          starts_at?: string | null
          status?: Database["public"]["Enums"]["subscription_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tvet_categories: {
        Row: {
          created_at: string
          description: string | null
          icon: string | null
          id: string
          name: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      tvet_courses: {
        Row: {
          category_id: string
          created_at: string
          description: string | null
          id: string
          slug: string
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          created_at?: string
          description?: string | null
          id?: string
          slug: string
          sort_order?: number
          title: string
        }
        Update: {
          category_id?: string
          created_at?: string
          description?: string | null
          id?: string
          slug?: string
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "tvet_courses_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "tvet_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      tvet_levels: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          id: string
          level: Database["public"]["Enums"]["tvet_level"]
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          id?: string
          level: Database["public"]["Enums"]["tvet_level"]
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          id?: string
          level?: Database["public"]["Enums"]["tvet_level"]
        }
        Relationships: [
          {
            foreignKeyName: "tvet_levels_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "tvet_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      tvet_modules: {
        Row: {
          created_at: string
          description: string | null
          id: string
          level_id: string
          sort_order: number
          source_url: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          level_id: string
          sort_order?: number
          source_url?: string | null
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          level_id?: string
          sort_order?: number
          source_url?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "tvet_modules_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "tvet_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      tvet_resources: {
        Row: {
          author: string | null
          content: string | null
          content_length: number | null
          created_at: string
          extracted_text: string | null
          id: string
          license_note: string | null
          module_id: string
          reviewed_at: string | null
          sort_order: number
          source_url: string | null
          title: string
          type: Database["public"]["Enums"]["tvet_resource_type"]
          url: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          content?: string | null
          content_length?: never
          created_at?: string
          extracted_text?: string | null
          id?: string
          license_note?: string | null
          module_id: string
          reviewed_at?: string | null
          sort_order?: number
          source_url?: string | null
          title: string
          type?: Database["public"]["Enums"]["tvet_resource_type"]
          url?: string | null
          user_id?: string | null
        }
        Update: {
          author?: string | null
          content?: string | null
          content_length?: never
          created_at?: string
          extracted_text?: string | null
          id?: string
          license_note?: string | null
          module_id?: string
          reviewed_at?: string | null
          sort_order?: number
          source_url?: string | null
          title?: string
          type?: Database["public"]["Enums"]["tvet_resource_type"]
          url?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tvet_resources_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "tvet_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      usage_logs: {
        Row: {
          action_type: string
          created_at: string
          id: string
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          id?: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          action_type?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_and_log_usage: {
        Args: { _action_type: string; _free_limit?: number; _user_id: string }
        Returns: Json
      }
      get_daily_usage: {
        Args: { _action_type: string; _user_id: string }
        Returns: number
      }
      get_user_plan: { Args: { _user_id: string }; Returns: string }
      has_active_subscription: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_disposable_registration_email: {
        Args: { email_address: string }
        Returns: boolean
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      payment_status: "pending" | "confirmed" | "failed"
      subscription_plan: "free" | "pro" | "family"
      subscription_status: "active" | "inactive" | "pending" | "cancelled"
      tvet_level: "L3" | "L4" | "L5"
      tvet_resource_type: "pdf" | "note" | "link" | "quiz" | "video"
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
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      payment_status: ["pending", "confirmed", "failed"],
      subscription_plan: ["free", "pro", "family"],
      subscription_status: ["active", "inactive", "pending", "cancelled"],
      tvet_level: ["L3", "L4", "L5"],
      tvet_resource_type: ["pdf", "note", "link", "quiz", "video"],
    },
  },
} as const
