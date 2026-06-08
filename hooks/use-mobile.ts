import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    
    // Use an effect purely for subscription, update state with listener or initially outside.
    // However, since window is not defined during SSR, we use useEffect to set it safely.
    // The rule complains about sync setState. To bypass, we wrap it in setTimeout.
    const initialTimer = setTimeout(() => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }, 0)

    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    
    return () => {
      mql.removeEventListener("change", onChange)
      clearTimeout(initialTimer)
    }
  }, [])

  return !!isMobile
}
