import { getToken } from "next-auth/jwt"
import { NextResponse, type NextRequest } from "next/server"

import { SIGN_IN_URL, SIGN_UP_URL } from "@/lib/auth/routes"

function normalizePath(path: string) {
  const normalizedPath = path.replace(/\/+$/, "")
  return normalizedPath || "/"
}

function isPublicAuthRoute(pathname: string) {
  const path = normalizePath(pathname)

  return [SIGN_IN_URL, SIGN_UP_URL].some((route) => {
    const publicPath = normalizePath(route)
    return path === publicPath || path.startsWith(`${publicPath}/`)
  })
}

function redirectToSignIn(request: NextRequest) {
  const signInUrl = new URL(SIGN_IN_URL, request.url)
  signInUrl.searchParams.set("callbackUrl", request.nextUrl.href)
  return NextResponse.redirect(signInUrl)
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isNextAuthRoute = pathname === "/api/auth" || pathname.startsWith("/api/auth/")

  if (isPublicAuthRoute(pathname) || isNextAuthRoute) {
    return NextResponse.next()
  }

  const secret = process.env.NEXTAUTH_SECRET

  if (!secret) {
    return redirectToSignIn(request)
  }

  const token = await getToken({ req: request, secret })

  if (token) {
    return NextResponse.next()
  }

  return redirectToSignIn(request)
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.).*)"],
}