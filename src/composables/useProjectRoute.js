import { computed } from "vue"
import { useRoute } from "vue-router"
import {
  getProjectLH,
  hasProjectLH,
} from "@/layout/components/Sidebar/projectRouteSync.js"

/**
 * ???��?????????????? orderNumber(LH)?????????��???? LH ????????��???????
 */
export function useProjectRoute() {
  const route = useRoute()

  const projectLH = computed(() => getProjectLH(route))
  const hasProjectOrderNumber = computed(() => hasProjectLH(route))

  const requireProjectLH = () => projectLH.value || ""

  return {
    route,
    projectLH,
    hasProjectOrderNumber,
    requireProjectLH,
  }
}
