import CommonOverlay from '@/components/overlays/CommonOverlay.vue'
import type { CommonOverlayProps } from '@/components/overlays/CommonOverlay.vue'

const useCommonOverlay =
  () =>
  (options: CommonOverlayProps): Promise<boolean> =>
    useOverlay().create(CommonOverlay, { props: options }).open()

export default useCommonOverlay
