import { getDb } from "./mongo"
import type { User, CreateUserData } from "@/types/user"
import { ObjectId } from "mongodb"

export async function findOrCreateUser(userData: CreateUserData): Promise<User> {
  const db = await getDb()

  // Try to find existing user by email
  let user = await db.collection("users").findOne({ email: userData.email })

  if (user) {
    // Update user info if name or phone changed
    const updates: Partial<User> = {
      updated_at: new Date(),
    }

    if (user.name !== userData.name) {
      updates.name = userData.name
    }

    if (userData.phone && user.phone !== userData.phone) {
      updates.phone = userData.phone
    }


    if (Object.keys(updates).length > 1) {
      // More than just updated_at
      await db.collection("users").updateOne({ _id: user._id }, { $set: updates })
      user = { ...user, ...updates }
    }

    return user as User
  }

  // Create new user
  const newUser: Omit<User, "_id"> = {
    email: userData.email,
    name: userData.name,
    phone: userData.phone,
    created_at: new Date(),
    updated_at: new Date(),
    total_reservations: 0,
    total_spent: 0,
  }

  const result = await db.collection("users").insertOne(newUser)

  return {
    ...newUser,
    _id: result.insertedId,
  } as User
}

export async function updateUserStats(userId: string, reservationPrice: number, increment = true) {
  const db = await getDb()

  const update = increment
    ? {
        $inc: {
          total_reservations: 1,
          total_spent: reservationPrice,
        },
        $set: { updated_at: new Date() },
      }
    : {
        $inc: {
          total_reservations: -1,
          total_spent: -reservationPrice,
        },
        $set: { updated_at: new Date() },
      }

  await db.collection("users").updateOne({ _id: new ObjectId(userId) }, update)
}

export async function getUserReservations(userEmail: string) {
  const db = await getDb()

  const reservations = await db
    .collection("reservations")
    .find({ user_email: userEmail })
    .sort({ created_at: -1 })
    .toArray()

  return reservations
}

export async function getUserById(userId: string): Promise<User | null> {
  const db = await getDb()

  const user = await db.collection("users").findOne({ _id: new ObjectId(userId) })

  return user as User | null
}
