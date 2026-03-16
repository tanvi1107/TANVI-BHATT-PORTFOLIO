import { CheckCircle2, XCircle } from 'lucide-react'

type Props = { type: 'success' | 'error'; message: string; onClose: () => void }
export default function Toast({ type, message, onClose }: Props) {
  const Icon = type === 'success' ? CheckCircle2 : XCircle
  const color = type === 'success' ? 'text-success' : 'text-danger'
  return (
    <div role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-soft">
        <Icon className={`${color} h-5 w-5`} />
        <p className="text-sm">{message}</p>
        <button className="text-muted hover:text-foreground" onClick={onClose} aria-label="Close">✕</button>
      </div>
    </div>
  )
}
