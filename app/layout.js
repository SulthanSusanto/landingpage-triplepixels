"use client"
import { useEffect } from "react"
import "swiper/css"
import "../public/assets/css/styles.css"
import "jarallax/dist/jarallax.min.css"
import "swiper/css/effect-fade"

import "photoswipe/dist/photoswipe.css"
import { usePathname, useRouter } from "next/navigation"
import { parallaxMouseMovement, parallaxScroll } from "@/utlis/parallax"

import "tippy.js/dist/tippy.css"
import { init_wow } from "@/utlis/initWowjs"
import { headerChangeOnScroll } from "@/utlis/changeHeaderOnScroll"

// Static flag to control access - only home page is accessible
const COMING_SOON_MODE = true

export default function RootLayout({ children }) {
  const path = usePathname()
  const router = useRouter()

  useEffect(() => {
    // Redirect to home page if not already there and in coming soon mode
    if (COMING_SOON_MODE && path !== "/") {
      router.push("/")
      return
    }

    init_wow()
    parallaxMouseMovement()
    var mainNav = document.querySelector(".main-nav")
    if (mainNav?.classList.contains("transparent")) {
      mainNav.classList.add("js-transparent")
    } else if (!mainNav?.classList?.contains("dark")) {
      mainNav?.classList.add("js-no-transparent-white")
    }

    window.addEventListener("scroll", headerChangeOnScroll)
    parallaxScroll()
    return () => {
      window.removeEventListener("scroll", headerChangeOnScroll)
    }
  }, [path, router])

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Import the script only on the client side
      import("bootstrap/dist/js/bootstrap.esm").then(() => {
        // Module is imported, you can access any exported functionality if
      })
    }
  }, [])

  return (
    <html lang='en' className='no-mobile no-touch' suppressHydrationWarning>
      <head>
        <link
          href='https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap'
          rel='stylesheet'
        />
      </head>
      <body className='appear-animate body'>{children}</body>
    </html>
  )
}
