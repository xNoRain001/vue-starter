import ConfirmDialog from '@/components/overlays/ConfirmDialog.vue'
import type { ConfirmDialogProps } from '@/components/overlays/ConfirmDialog.vue'

const useConfirmDialog =
  () =>
  (options: ConfirmDialogProps): Promise<boolean> =>
    useOverlay().create(ConfirmDialog, { props: options }).open()

export default useConfirmDialog
