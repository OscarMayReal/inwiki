"use client"

const sessionKey = "inwiki.keystone.session"

export function getSessionId() {
  if (typeof window === "undefined") return null
  return window.sessionStorage.getItem(sessionKey)
}

export function setSessionId(sessionId: string | null) {
  if (typeof window === "undefined") return
  if (sessionId) window.sessionStorage.setItem(sessionKey, sessionId)
  else window.sessionStorage.removeItem(sessionKey)
}
