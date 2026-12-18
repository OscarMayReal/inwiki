"use client"

import { useAuth } from "keystone-lib"

export function useAppAuth() {
  return useAuth({
    keystoneUrl: process.env.NEXT_PUBLIC_KEYSTONE_URL!,
    appId: process.env.NEXT_PUBLIC_APP_ID!,
  })
}
