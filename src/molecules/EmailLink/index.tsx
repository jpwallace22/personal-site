"use client"

import { ComponentPropsWithoutRef, FC, MouseEvent, useState } from "react"

// The address, reversed and base64 encoded. Don't write it out anywhere in this
// repo: the page, the JavaScript bundle and the source are all public.
const ENCODED = "bW9jLmxpYW1nQDIyZWNhbGxhd3Bq"

const mailto = () => `mailto:${Array.from(atob(ENCODED)).reverse().join("")}`

type EmailLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href">

/**
 * An email link that hides the address from bots.
 *
 * The address isn't in the HTML, and running the page's JavaScript doesn't reveal
 * it either. It is only decoded once someone hovers, focuses, touches or clicks.
 */
const EmailLink: FC<EmailLinkProps> = ({ children, ...props }) => {
  const [href, setHref] = useState("#page-footer")
  const reveal = () => setHref(mailto())

  const handleClick = (e: MouseEvent) => {
    e.preventDefault()
    window.location.assign(mailto())
  }

  return (
    <a
      {...props}
      href={href}
      onPointerEnter={reveal}
      onTouchStart={reveal}
      onFocus={reveal}
      onClick={handleClick}
    >
      {children}
    </a>
  )
}

export default EmailLink
