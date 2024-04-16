import {  type NextRequest } from 'next/server'



export function middleware(request: NextRequest) {
  console.log("Running middleware function...")

  const token = request.cookies.get('token')?.value

  console.log("token:", token)
  console.log("token:", token)

  if (!token && !request.nextUrl.pathname.startsWith('/auth')) {
    console.log("Redirecting to home page...")
    return Response.redirect(new URL('/auth/auth2/login', request.url))

  }

  if (token && request.nextUrl.pathname.startsWith('/auth')) {
    console.log("Redirecting to login page...")
    return Response.redirect(new URL('/', request.url))
  }

  console.log("Middleware function completed.")
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}