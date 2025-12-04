import { NextRequest, NextResponse } from "next/server";

/** Function name can not be changed. */
export default function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl;
    console.log(`Middleware triggered for path: ${pathname}`);
    //const session = ;
    //if(session) {
      //  return NextResponse.next();
    //}
    return NextResponse.next();
    return NextResponse.redirect(new URL("/", req.url));
}

export const config = {
    matcher: ["/agency-management/:path*"],
};
