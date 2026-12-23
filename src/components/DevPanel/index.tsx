"use client"

import { type FC, type MouseEvent, useEffect, useRef, useState, useTransition } from "react"
import Switch from "@molecules/Switch"
import { DRAFTS_COOKIE } from "src/drafts/constants"
import { setDrafts } from "src/drafts/setDrafts"

interface DevPanelProps {
  /** Whether the page was rendered with drafts. */
  drafts: boolean
}

// Set while turning drafts back on, so a failed attempt can't reload forever.
const RESTORING = "drafts-restoring"

// A full reload, because a soft refresh leaves a draft's 404 on screen.
const reload = () => window.location.reload()

const wantsDrafts = () => document.cookie.split("; ").includes(`${DRAFTS_COOKIE}=on`)

/** Site switches, opened with Cmd+K (Ctrl+K on Windows and Linux). */
const DevPanel: FC<DevPanelProps> = ({ drafts }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [checked, setChecked] = useState(drafts)
  const [pending, startTransition] = useTransition()

  const change = (on: boolean) => {
    setChecked(on)
    startTransition(async () => {
      try {
        await setDrafts(on)
        reload()
      } catch {
        setChecked(!on)
      }
    })
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return
      e.preventDefault()
      if (dialog.current?.open) {
        dialog.current.close()
      } else {
        dialog.current?.showModal()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  // The choice outlives Draft Mode itself (a closed browser, a new deploy), so
  // turn it back on when they disagree.
  useEffect(() => {
    if (drafts) {
      sessionStorage.removeItem(RESTORING)
      return
    }
    if (!wantsDrafts() || sessionStorage.getItem(RESTORING)) return
    sessionStorage.setItem(RESTORING, "true")
    setDrafts(true)
      .then(reload)
      .catch(() => {})
  }, [drafts])

  const closeOnBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close()
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="dev-panel-title"
      onClick={closeOnBackdrop}
      className="mx-auto mt-[20vh] w-[calc(100%-2rem)] max-w-md rounded-lg border border-primary-500 bg-common-white p-0 text-common-black shadow-standard backdrop:bg-purple-950/70 dark:bg-purple-900 dark:text-common-white"
    >
      <div className="flex flex-col gap-6 p-6">
        <div className="flex items-center justify-between">
          <h2 id="dev-panel-title" className="font-display text-2xl font-bold">
            Dev panel
          </h2>
          <kbd className="font-mono text-sm text-gray-700 dark:text-gray-300">esc</kbd>
        </div>
        <div className="flex items-center justify-between gap-6">
          <div>
            <label htmlFor="dev-panel-drafts" className="font-bold">
              Show drafts
            </label>
            <p id="dev-panel-drafts-hint" className="text-sm">
              Unpublished posts and projects, in this browser only.
            </p>
          </div>
          <Switch
            id="dev-panel-drafts"
            aria-describedby="dev-panel-drafts-hint"
            checked={checked}
            disabled={pending}
            onCheckedChange={change}
          />
        </div>
      </div>
    </dialog>
  )
}

export default DevPanel
