import { getServerSession } from "next-auth/next"
import { connection } from "next/server"

import { authOptions } from "@/lib/auth"

export async function getAuthSession() {
  await connection()

  if (!process.env.NEXTAUTH_SECRET) {
    return null
  }

  return getServerSession(authOptions)
}