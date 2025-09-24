import { ObjectId } from "mongodb"

export interface User {
  _id?: ObjectId
  email: string
  name: string
  phone?: string
  created_at: Date
  updated_at: Date
  total_reservations: number
  total_spent: number
  notes?: string
}

export interface CreateUserData {
  email: string
  name: string
  phone?: string
}