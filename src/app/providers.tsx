import { useEffect, useRef } from 'react'
import { RouterProvider, type Location } from 'react-router'
import { router } from '@/app/router'

const formatLocation = (location: Location) => {
  return `${location.pathname}${location.search}${location.hash}`
}

const AppProviders = () => {
  const currentLocationRef = useRef(router.state.location)

  useEffect(() => {
    return router.subscribe((state) => {
      if (state.navigation.state !== 'idle') {
        return
      }

      const previousLocation = currentLocationRef.current
      const nextLocation = state.location

      if (previousLocation.key === nextLocation.key) {
        return
      }

      console.log('[route.after]', {
        from: formatLocation(previousLocation),
        to: formatLocation(nextLocation),
      })

      currentLocationRef.current = nextLocation
    })
  }, [])

  return <RouterProvider router={router} />
}

export default AppProviders