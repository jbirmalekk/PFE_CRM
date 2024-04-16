import {  type NextRequest } from 'next/server'



export function middleware(request: NextRequest) {
  console.log("Running middleware function...")

  const currentUser = request.cookies.get('currentUser')?.value

  console.log("currentUser:", currentUser)

  if (currentUser && !request.nextUrl.pathname.startsWith('/')) {
    console.log("Redirecting to home page...")
    return Response.redirect(new URL('/', request.url))
  }

  if (!currentUser && !request.nextUrl.pathname.startsWith('/auth/auth2/login')) {
    console.log("Redirecting to login page...")
    return Response.redirect(new URL('/auth/auth2/login', request.url))
  }

  console.log("Middleware function completed.")
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}