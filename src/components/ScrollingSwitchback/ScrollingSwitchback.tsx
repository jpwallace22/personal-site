"use client"

import { ComponentPropsWithoutRef, createRef, FC, type ReactNode } from "react"
import { cva } from "class-variance-authority"
import { twMerge } from "tailwind-merge"
import Circle from "@molecules/Circle"
import Media, { mediaSize } from "@molecules/Media"
import { separateSwitchbacks } from "@components/ScrollingSwitchback/utils/separateSwitchbacks"
import { useIntersection } from "@utils/hooks/useIntersectionObserver"
import type { Switchback } from "src/content/schema"

export interface ScrollingSwitchbackProps extends ComponentPropsWithoutRef<"div"> {
  switchbacks: Switchback[]
  /** Bodies are rendered on the server and passed in, index-aligned with switchbacks. */
  bodies?: ReactNode[]
}

const contentStyles = cva(["card", "p-8", "gradient-radial-mono", "gap-8", "grid"], {
  variants: {
    active: {
      true: ["border-gradient-primary", "shadow-standard"],
    },
  },
})

const imageStyles = cva(["sticky top-1/4 w-full rounded-lg invisible"], {
  variants: {
    active: {
      true: ["visible"],
    },
  },
})

const ScrollingSwitchback: FC<ScrollingSwitchbackProps> = ({
  switchbacks,
  bodies,
  className,
  ...props
}) => {
  const [contentArray, images] = separateSwitchbacks(switchbacks)
  const refs = Array.from({ length: contentArray.length }, () => createRef<HTMLDivElement>())
  const [_, activeIndex] = useIntersection(refs, { init: { threshold: 1 } })

  return (
    <div className={twMerge("relative flex gap-12", className)} {...props}>
      <div className="relative flex-auto">
        <Circle className="absolute -left-2/3 -top-20" size="lg" contrast="low" />
        <Circle className="absolute -left-1/3 bottom-0" size="md" contrast="high" />
        {images.map(
          ({ image }, i) =>
            image && (
              <Media
                key={i}
                src={image.url}
                {...mediaSize(image, 500, 200)}
                alt={image.alt || ""}
                poster={image.poster}
                loading="eager"
                active={i === activeIndex}
                className={twMerge(imageStyles({ active: i === activeIndex }))}
              />
            )
        )}
      </div>
      <div className="relative flex w-5/12 flex-col gap-[63vh] py-32">
        <Circle className="absolute left-2/3 top-1/3" size="lg" contrast="low" />
        {contentArray.map(({ heading }, i) => (
          <div
            key={heading}
            ref={refs[i]}
            className={twMerge(contentStyles({ active: i === activeIndex }))}
          >
            <h3 className="text-4xl xl:text-5xl">{heading}</h3>
            {bodies?.[i]}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ScrollingSwitchback
