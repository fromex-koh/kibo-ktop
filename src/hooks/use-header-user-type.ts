'use client'

import {useSyncExternalStore} from 'react'
import type {UserType} from '@/constants/header-navigation'

// 헤더가 지금 보여 주는 사용자 유형(기업 · 기관) — 헤더(composite/header)가 알리고, 푸터(composite/footer · custom/main-home-footer)가 읽는다.
// 로그인 전 헤더의 기업|기관 토글을 바꾸면 푸터의 메뉴 · 링크 경로도 같은 유형으로 바뀐다.
// 헤더가 아직 알리지 않았으면(서버 렌더 · 첫 그림) 사용처가 넘긴 기본값을 쓴다.
// [프론트엔드 연동] 로그인 후에는 헤더가 확정 유형(userType prop)을 알린다 — 별도 연결은 필요 없다.

let currentUserType: UserType | undefined
const listeners = new Set<() => void>()

export const publishHeaderUserType = (userType: UserType) => {
    if (currentUserType === userType) return
    currentUserType = userType
    listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

export const useHeaderUserType = (fallback: UserType): UserType =>
    useSyncExternalStore(
        subscribe,
        () => currentUserType ?? fallback,
        () => fallback,
    )
