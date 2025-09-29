import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    if (req.nextUrl.pathname.startsWith('/dashboard') || req.nextUrl.pathname.startsWith('/products')) {
      const userEmail = req.nextauth.token?.email as string;
      const tokenRole = (req.nextauth.token as any)?.role;
      
      const userRole = tokenRole || 'customer';
      
      if (userRole !== 'admin') {
        return NextResponse.redirect(new URL('/not-allowed', req.url));
      }
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/products/:path*"],
};
