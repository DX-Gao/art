import { onBeforeUnmount, onMounted } from "vue"
import { handleFormFieldNavigationKeydown } from "@/utils/formFieldNavigation"
import "./formFieldNavigation.css"

/** ?????›Å?????????? / Tab ?§Ý?????????????????????? ref ??????¨¢? */
export function useFormFieldNavigation(containerRef) {
  const onKeydown = event => {
    const container = containerRef.value
    if (!container) return
    handleFormFieldNavigationKeydown(event, container)
  }

  onMounted(() => {
    containerRef.value?.addEventListener("keydown", onKeydown, true)
  })

  onBeforeUnmount(() => {
    containerRef.value?.removeEventListener("keydown", onKeydown, true)
  })
}
