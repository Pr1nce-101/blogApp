import { useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'

const MAX_SIZE = 5 * 1024 * 1024 // 5 MB

export default function ImageUpload({ label = 'Image (optional)', value, onChange }) {
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Please choose an image file.')
    if (file.size > MAX_SIZE) return setError('That image is over 5 MB.')
    setError('')
    onChange({ file, preview: URL.createObjectURL(file) })
  }

  const remove = () => {
    if (inputRef.current) inputRef.current.value = ''
    onChange(null)
  }

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-forest">{label}</p>

      {value ? (
        <div className="relative">
          <img src={value} alt="Selected" className="aspect-video w-full rounded-2xl object-cover" />
          <button
            type="button"
            onClick={remove}
            aria-label="Remove image"
            className="absolute right-3 top-3 rounded-full bg-forest/80 p-2 text-cream transition hover:bg-forest"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-clay bg-clay/10 px-6 py-8 text-center transition hover:bg-clay/20 focus-within:outline-2 focus-within:outline-teal">
          <ImagePlus className="size-6 text-moss" />
          <span className="text-[15px] font-semibold text-forest">Click to upload an image</span>
          <span className="text-[13px] text-moss">PNG or JPG, up to 5 MB</span>
          <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} className="sr-only" />
        </label>
      )}

      {error && <p role="alert" className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  )
}