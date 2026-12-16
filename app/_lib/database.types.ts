
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "account_facilities": {
                  Row: {
                    "account_id": string,"created_at": string,"facility_id": string,"id": string,"status": Database["public"]['Enums']["account_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "account_id": string,"created_at"?: string,"facility_id": string,"id"?: string,"status"?: Database["public"]['Enums']["account_status"],"updated_at"?: string
                  }
                  Update: {
                    "account_id"?: string,"created_at"?: string,"facility_id"?: string,"id"?: string,"status"?: Database["public"]['Enums']["account_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "account_facilities_account_id_fkey"
      columns: ["account_id"]
isOneToOne: false
      referencedRelation: "accounts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "account_facilities_facility_id_fkey"
      columns: ["facility_id"]
isOneToOne: false
      referencedRelation: "facilities"
      referencedColumns: ["id"]
    }
                  ]
                },"accounts": {
                  Row: {
                    "auth_id": string | null,"company_id": string | null,"created_at": string,"division_id": string | null,"email": string,"id": string,"name": string,"role": Database["public"]['Enums']["user_role"],"status": Database["public"]['Enums']["account_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "auth_id"?: string | null,"company_id"?: string | null,"created_at"?: string,"division_id"?: string | null,"email": string,"id"?: string,"name": string,"role"?: Database["public"]['Enums']["user_role"],"status"?: Database["public"]['Enums']["account_status"],"updated_at"?: string
                  }
                  Update: {
                    "auth_id"?: string | null,"company_id"?: string | null,"created_at"?: string,"division_id"?: string | null,"email"?: string,"id"?: string,"name"?: string,"role"?: Database["public"]['Enums']["user_role"],"status"?: Database["public"]['Enums']["account_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "accounts_company_id_fkey"
      columns: ["company_id"]
isOneToOne: false
      referencedRelation: "companies"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "accounts_division_id_fkey"
      columns: ["division_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    }
                  ]
                },"companies": {
                  Row: {
                    "address": string | null,"corporate_number": string | null,"created_at": string,"email": string | null,"established_date": string | null,"fax": string | null,"id": string,"invoice_number": string | null,"name": string,"name_kana": string | null,"postal_code": string | null,"remarks": string | null,"representative_name": string | null,"representative_name_kana": string | null,"representative_position": string | null,"status": Database["public"]['Enums']["entity_status"],"tel": string | null,"updated_at": string,"url": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "address"?: string | null,"corporate_number"?: string | null,"created_at"?: string,"email"?: string | null,"established_date"?: string | null,"fax"?: string | null,"id"?: string,"invoice_number"?: string | null,"name": string,"name_kana"?: string | null,"postal_code"?: string | null,"remarks"?: string | null,"representative_name"?: string | null,"representative_name_kana"?: string | null,"representative_position"?: string | null,"status"?: Database["public"]['Enums']["entity_status"],"tel"?: string | null,"updated_at"?: string,"url"?: string | null
                  }
                  Update: {
                    "address"?: string | null,"corporate_number"?: string | null,"created_at"?: string,"email"?: string | null,"established_date"?: string | null,"fax"?: string | null,"id"?: string,"invoice_number"?: string | null,"name"?: string,"name_kana"?: string | null,"postal_code"?: string | null,"remarks"?: string | null,"representative_name"?: string | null,"representative_name_kana"?: string | null,"representative_position"?: string | null,"status"?: Database["public"]['Enums']["entity_status"],"tel"?: string | null,"updated_at"?: string,"url"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"company_overview_sections": {
                  Row: {
                    "body": string,"company_id": string | null,"created_at": string,"id": string,"status": Database["public"]['Enums']["job_publish_status"],"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body": string,"company_id"?: string | null,"created_at"?: string,"id"?: string,"status"?: Database["public"]['Enums']["job_publish_status"],"title": string,"updated_at"?: string
                  }
                  Update: {
                    "body"?: string,"company_id"?: string | null,"created_at"?: string,"id"?: string,"status"?: Database["public"]['Enums']["job_publish_status"],"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "company_overview_sections_company_id_fkey"
      columns: ["company_id"]
isOneToOne: false
      referencedRelation: "companies"
      referencedColumns: ["id"]
    }
                  ]
                },"contact_persons": {
                  Row: {
                    "company_id": string | null,"contact_info_lines": string,"corp_name": string,"created_at": string,"dept_name": string | null,"division_id": string | null,"facility_id": string | null,"facility_name": string | null,"id": string,"status": Database["public"]['Enums']["master_item_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "company_id"?: string | null,"contact_info_lines"?: string,"corp_name": string,"created_at"?: string,"dept_name"?: string | null,"division_id"?: string | null,"facility_id"?: string | null,"facility_name"?: string | null,"id"?: string,"status"?: Database["public"]['Enums']["master_item_status"],"updated_at"?: string
                  }
                  Update: {
                    "company_id"?: string | null,"contact_info_lines"?: string,"corp_name"?: string,"created_at"?: string,"dept_name"?: string | null,"division_id"?: string | null,"facility_id"?: string | null,"facility_name"?: string | null,"id"?: string,"status"?: Database["public"]['Enums']["master_item_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "contact_persons_company_id_fkey"
      columns: ["company_id"]
isOneToOne: false
      referencedRelation: "companies"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "contact_persons_division_id_fkey"
      columns: ["division_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "contact_persons_facility_id_fkey"
      columns: ["facility_id"]
isOneToOne: false
      referencedRelation: "facilities"
      referencedColumns: ["id"]
    }
                  ]
                },"division_overview_sections": {
                  Row: {
                    "body": string,"created_at": string,"division_id": string | null,"id": string,"status": Database["public"]['Enums']["job_publish_status"],"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body": string,"created_at"?: string,"division_id"?: string | null,"id"?: string,"status"?: Database["public"]['Enums']["job_publish_status"],"title": string,"updated_at"?: string
                  }
                  Update: {
                    "body"?: string,"created_at"?: string,"division_id"?: string | null,"id"?: string,"status"?: Database["public"]['Enums']["job_publish_status"],"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "division_overview_sections_division_id_fkey"
      columns: ["division_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    }
                  ]
                },"divisions": {
                  Row: {
                    "address": string | null,"company_id": string | null,"created_at": string,"email": string | null,"established_date": string | null,"fax": string | null,"id": string,"name": string,"name_kana": string | null,"postal_code": string | null,"remarks": string | null,"representative_name": string | null,"representative_name_kana": string | null,"representative_position": string | null,"status": Database["public"]['Enums']["entity_status"],"tel": string | null,"updated_at": string,"url": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "address"?: string | null,"company_id"?: string | null,"created_at"?: string,"email"?: string | null,"established_date"?: string | null,"fax"?: string | null,"id"?: string,"name": string,"name_kana"?: string | null,"postal_code"?: string | null,"remarks"?: string | null,"representative_name"?: string | null,"representative_name_kana"?: string | null,"representative_position"?: string | null,"status"?: Database["public"]['Enums']["entity_status"],"tel"?: string | null,"updated_at"?: string,"url"?: string | null
                  }
                  Update: {
                    "address"?: string | null,"company_id"?: string | null,"created_at"?: string,"email"?: string | null,"established_date"?: string | null,"fax"?: string | null,"id"?: string,"name"?: string,"name_kana"?: string | null,"postal_code"?: string | null,"remarks"?: string | null,"representative_name"?: string | null,"representative_name_kana"?: string | null,"representative_position"?: string | null,"status"?: Database["public"]['Enums']["entity_status"],"tel"?: string | null,"updated_at"?: string,"url"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "divisions_company_id_fkey"
      columns: ["company_id"]
isOneToOne: false
      referencedRelation: "companies"
      referencedColumns: ["id"]
    }
                  ]
                },"employment_types": {
                  Row: {
                    "created_at": string,"id": string,"name": string,"sort_order": number,"status": Database["public"]['Enums']["master_item_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"name": string,"sort_order"?: number,"status"?: Database["public"]['Enums']["master_item_status"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"name"?: string,"sort_order"?: number,"status"?: Database["public"]['Enums']["master_item_status"],"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"facilities": {
                  Row: {
                    "address": string | null,"company_id": string | null,"created_at": string,"division_id": string | null,"email": string | null,"established_date": string | null,"fax": string | null,"id": string,"name": string,"name_kana": string | null,"postal_code": string | null,"remarks": string | null,"representative_name": string | null,"representative_name_kana": string | null,"representative_position": string | null,"status": Database["public"]['Enums']["entity_status"],"tel": string | null,"updated_at": string,"url": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "address"?: string | null,"company_id"?: string | null,"created_at"?: string,"division_id"?: string | null,"email"?: string | null,"established_date"?: string | null,"fax"?: string | null,"id"?: string,"name": string,"name_kana"?: string | null,"postal_code"?: string | null,"remarks"?: string | null,"representative_name"?: string | null,"representative_name_kana"?: string | null,"representative_position"?: string | null,"status"?: Database["public"]['Enums']["entity_status"],"tel"?: string | null,"updated_at"?: string,"url"?: string | null
                  }
                  Update: {
                    "address"?: string | null,"company_id"?: string | null,"created_at"?: string,"division_id"?: string | null,"email"?: string | null,"established_date"?: string | null,"fax"?: string | null,"id"?: string,"name"?: string,"name_kana"?: string | null,"postal_code"?: string | null,"remarks"?: string | null,"representative_name"?: string | null,"representative_name_kana"?: string | null,"representative_position"?: string | null,"status"?: Database["public"]['Enums']["entity_status"],"tel"?: string | null,"updated_at"?: string,"url"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "facilities_company_id_fkey"
      columns: ["company_id"]
isOneToOne: false
      referencedRelation: "companies"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "facilities_division_id_fkey"
      columns: ["division_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    }
                  ]
                },"facility_overview_sections": {
                  Row: {
                    "body": string,"created_at": string,"facility_id": string | null,"id": string,"status": Database["public"]['Enums']["job_publish_status"],"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body": string,"created_at"?: string,"facility_id"?: string | null,"id"?: string,"status"?: Database["public"]['Enums']["job_publish_status"],"title": string,"updated_at"?: string
                  }
                  Update: {
                    "body"?: string,"created_at"?: string,"facility_id"?: string | null,"id"?: string,"status"?: Database["public"]['Enums']["job_publish_status"],"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "facility_overview_sections_facility_id_fkey"
      columns: ["facility_id"]
isOneToOne: false
      referencedRelation: "facilities"
      referencedColumns: ["id"]
    }
                  ]
                },"job_boards": {
                  Row: {
                    "created_at": string,"id": string,"name": string,"sort_order": number,"status": Database["public"]['Enums']["master_item_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"name": string,"sort_order"?: number,"status"?: Database["public"]['Enums']["master_item_status"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"name"?: string,"sort_order"?: number,"status"?: Database["public"]['Enums']["master_item_status"],"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"job_postings": {
                  Row: {
                    "adjustment_allowance_max": number | null,"adjustment_allowance_min": number | null,"age_limit_enabled": Database["public"]['Enums']["age_limit_type"],"age_limit_reason": Database["public"]['Enums']["age_limit_reason"] | null,"age_max": number | null,"age_min": number | null,"base_salary_max": number | null,"base_salary_min": number | null,"bonus_max": number | null,"bonus_min": number | null,"business_allowance_max": number | null,"business_allowance_min": number | null,"commuting_method": string | null,"company_id": string | null,"company_overview_id": string | null,"contact_person_id": string | null,"created_at": string,"created_by": string | null,"detail": string | null,"division_id": string | null,"division_overview_id": string | null,"education": string | null,"employment_type_id": string | null,"facility_id": string | null,"facility_overview_id": string | null,"holidays": string | null,"id": string,"images": NonNullable<Json>,"job_description": string | null,"job_type_id": string | null,"night_shift_allowance_max": number | null,"night_shift_allowance_min": number | null,"probation_period": string | null,"publish_status": Database["public"]['Enums']["job_publish_status"],"qualification_allowance_max": number | null,"qualification_allowance_min": number | null,"recruitment_background": string | null,"required_qualifications": string | null,"requirements": string | null,"salary_remarks": string | null,"salary_type": Database["public"]['Enums']["salary_type"],"selection_process": string | null,"social_insurance": string | null,"special_holidays": string | null,"standby_allowance_max": number | null,"standby_allowance_min": number | null,"title": string,"training_system": string | null,"treatment_improvement_max": number | null,"treatment_improvement_min": number | null,"updated_at": string,"visit_allowance_max": number | null,"visit_allowance_min": number | null,"welcome_requirements": string | null,"welfare_select": string | null,"welfare_text": string | null,"work_hours": string | null,"work_style": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "adjustment_allowance_max"?: number | null,"adjustment_allowance_min"?: number | null,"age_limit_enabled"?: Database["public"]['Enums']["age_limit_type"],"age_limit_reason"?: Database["public"]['Enums']["age_limit_reason"] | null,"age_max"?: number | null,"age_min"?: number | null,"base_salary_max"?: number | null,"base_salary_min"?: number | null,"bonus_max"?: number | null,"bonus_min"?: number | null,"business_allowance_max"?: number | null,"business_allowance_min"?: number | null,"commuting_method"?: string | null,"company_id"?: string | null,"company_overview_id"?: string | null,"contact_person_id"?: string | null,"created_at"?: string,"created_by"?: string | null,"detail"?: string | null,"division_id"?: string | null,"division_overview_id"?: string | null,"education"?: string | null,"employment_type_id"?: string | null,"facility_id"?: string | null,"facility_overview_id"?: string | null,"holidays"?: string | null,"id"?: string,"images"?: NonNullable<Json>,"job_description"?: string | null,"job_type_id"?: string | null,"night_shift_allowance_max"?: number | null,"night_shift_allowance_min"?: number | null,"probation_period"?: string | null,"publish_status"?: Database["public"]['Enums']["job_publish_status"],"qualification_allowance_max"?: number | null,"qualification_allowance_min"?: number | null,"recruitment_background"?: string | null,"required_qualifications"?: string | null,"requirements"?: string | null,"salary_remarks"?: string | null,"salary_type"?: Database["public"]['Enums']["salary_type"],"selection_process"?: string | null,"social_insurance"?: string | null,"special_holidays"?: string | null,"standby_allowance_max"?: number | null,"standby_allowance_min"?: number | null,"title": string,"training_system"?: string | null,"treatment_improvement_max"?: number | null,"treatment_improvement_min"?: number | null,"updated_at"?: string,"visit_allowance_max"?: number | null,"visit_allowance_min"?: number | null,"welcome_requirements"?: string | null,"welfare_select"?: string | null,"welfare_text"?: string | null,"work_hours"?: string | null,"work_style"?: string | null
                  }
                  Update: {
                    "adjustment_allowance_max"?: number | null,"adjustment_allowance_min"?: number | null,"age_limit_enabled"?: Database["public"]['Enums']["age_limit_type"],"age_limit_reason"?: Database["public"]['Enums']["age_limit_reason"] | null,"age_max"?: number | null,"age_min"?: number | null,"base_salary_max"?: number | null,"base_salary_min"?: number | null,"bonus_max"?: number | null,"bonus_min"?: number | null,"business_allowance_max"?: number | null,"business_allowance_min"?: number | null,"commuting_method"?: string | null,"company_id"?: string | null,"company_overview_id"?: string | null,"contact_person_id"?: string | null,"created_at"?: string,"created_by"?: string | null,"detail"?: string | null,"division_id"?: string | null,"division_overview_id"?: string | null,"education"?: string | null,"employment_type_id"?: string | null,"facility_id"?: string | null,"facility_overview_id"?: string | null,"holidays"?: string | null,"id"?: string,"images"?: NonNullable<Json>,"job_description"?: string | null,"job_type_id"?: string | null,"night_shift_allowance_max"?: number | null,"night_shift_allowance_min"?: number | null,"probation_period"?: string | null,"publish_status"?: Database["public"]['Enums']["job_publish_status"],"qualification_allowance_max"?: number | null,"qualification_allowance_min"?: number | null,"recruitment_background"?: string | null,"required_qualifications"?: string | null,"requirements"?: string | null,"salary_remarks"?: string | null,"salary_type"?: Database["public"]['Enums']["salary_type"],"selection_process"?: string | null,"social_insurance"?: string | null,"special_holidays"?: string | null,"standby_allowance_max"?: number | null,"standby_allowance_min"?: number | null,"title"?: string,"training_system"?: string | null,"treatment_improvement_max"?: number | null,"treatment_improvement_min"?: number | null,"updated_at"?: string,"visit_allowance_max"?: number | null,"visit_allowance_min"?: number | null,"welcome_requirements"?: string | null,"welfare_select"?: string | null,"welfare_text"?: string | null,"work_hours"?: string | null,"work_style"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "job_postings_company_id_fkey"
      columns: ["company_id"]
isOneToOne: false
      referencedRelation: "companies"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "job_postings_company_overview_id_fkey"
      columns: ["company_overview_id"]
isOneToOne: false
      referencedRelation: "company_overview_sections"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "job_postings_contact_person_id_fkey"
      columns: ["contact_person_id"]
isOneToOne: false
      referencedRelation: "contact_persons"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "job_postings_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "accounts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "job_postings_division_id_fkey"
      columns: ["division_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "job_postings_division_overview_id_fkey"
      columns: ["division_overview_id"]
isOneToOne: false
      referencedRelation: "division_overview_sections"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "job_postings_employment_type_id_fkey"
      columns: ["employment_type_id"]
isOneToOne: false
      referencedRelation: "employment_types"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "job_postings_facility_id_fkey"
      columns: ["facility_id"]
isOneToOne: false
      referencedRelation: "facilities"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "job_postings_facility_overview_id_fkey"
      columns: ["facility_overview_id"]
isOneToOne: false
      referencedRelation: "facility_overview_sections"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "job_postings_job_type_id_fkey"
      columns: ["job_type_id"]
isOneToOne: false
      referencedRelation: "job_types"
      referencedColumns: ["id"]
    }
                  ]
                },"job_summary_boards": {
                  Row: {
                    "created_at": string,"deadline": string | null,"id": string,"job_board_id": string,"job_posting_id": string,"media_name": string,"status": Database["public"]['Enums']["job_board_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"deadline"?: string | null,"id"?: string,"job_board_id": string,"job_posting_id": string,"media_name": string,"status"?: Database["public"]['Enums']["job_board_status"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"deadline"?: string | null,"id"?: string,"job_board_id"?: string,"job_posting_id"?: string,"media_name"?: string,"status"?: Database["public"]['Enums']["job_board_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "job_summary_boards_job_board_id_fkey"
      columns: ["job_board_id"]
isOneToOne: false
      referencedRelation: "job_boards"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "job_summary_boards_job_posting_id_fkey"
      columns: ["job_posting_id"]
isOneToOne: false
      referencedRelation: "job_postings"
      referencedColumns: ["id"]
    }
                  ]
                },"job_types": {
                  Row: {
                    "created_at": string,"id": string,"name": string,"sort_order": number,"status": Database["public"]['Enums']["master_item_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"name": string,"sort_order"?: number,"status"?: Database["public"]['Enums']["master_item_status"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"name"?: string,"sort_order"?: number,"status"?: Database["public"]['Enums']["master_item_status"],"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            [_ in never]: never
          }
          Enums: {
            "account_status": "active"|"suspended"|"disabled","age_limit_reason": "retirement_age_cap"|"legal_requirement"|"career_formation"|"skill_transfer"|"artistic_authenticity"|"senior_employment_promotion","age_limit_type": "none"|"limited","entity_status": "active"|"preparing"|"closed","job_board_status": "pending"|"active"|"paused"|"expired"|"closed","job_publish_status": "published"|"unpublished"|"draft"|"in_review","master_item_status": "active"|"inactive"|"archived","salary_type": "monthly"|"daily"|"hourly"|"yearly","service_type": "care_paid_nursing_home"|"residential_paid_nursing_home"|"service_senior_housing"|"group_home"|"short_stay"|"day_service_center"|"home_visit_care"|"home_visit_nursing"|"regular_patrol_home_care_nursing"|"home_care_support"|"care_plan_center"|"home_care_service"|"other","user_role": "SuperAdmin"|"Admin"|"User"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            "account_status": ["active", "suspended", "disabled"],"age_limit_reason": ["retirement_age_cap", "legal_requirement", "career_formation", "skill_transfer", "artistic_authenticity", "senior_employment_promotion"],"age_limit_type": ["none", "limited"],"entity_status": ["active", "preparing", "closed"],"job_board_status": ["pending", "active", "paused", "expired", "closed"],"job_publish_status": ["published", "unpublished", "draft", "in_review"],"master_item_status": ["active", "inactive", "archived"],"salary_type": ["monthly", "daily", "hourly", "yearly"],"service_type": ["care_paid_nursing_home", "residential_paid_nursing_home", "service_senior_housing", "group_home", "short_stay", "day_service_center", "home_visit_care", "home_visit_nursing", "regular_patrol_home_care_nursing", "home_care_support", "care_plan_center", "home_care_service", "other"],"user_role": ["SuperAdmin", "Admin", "User"]
          }
        }
} as const
