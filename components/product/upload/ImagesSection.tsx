'use client'

import React, { useRef, useEffect, useState } from 'react'
import { Upload, X, GripVertical } from 'lucide-react'

interface ImagesSectionProps {
  images: File[]
  onChange: (files: File[]) => void
  onError: (message: string) => void
}

export function ImagesSection({ images, onChange, onError }: ImagesSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [previewUrls, setPreviewUrls] = useState<string[]>([])

  // Generate and clean up preview URLs
  useEffect(() => {
    const urls = images.map((file) => URL.createObjectURL(file))
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPreviewUrls(urls)
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [images])

  const validateAndAddFiles = (fileList: FileList | null) => {
    if (!fileList) return
    const validFiles: File[] = []

    Array.from(fileList).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        onError(`"${file.name}" is not an image file.`)
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        onError(`"${file.name}" exceeds the 5MB size limit.`)
        return
      }
      validFiles.push(file)
    })

    const totalAllowed = 8 - images.length
    if (validFiles.length > totalAllowed) {
      onError(`You can upload a maximum of 8 images. ${totalAllowed} slots remaining.`)
    }
    const filesToAdd = validFiles.slice(0, totalAllowed)
    if (filesToAdd.length > 0) {
      onChange([...images, ...filesToAdd])
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    validateAndAddFiles(e.dataTransfer.files)
  }

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index)
    onChange(newImages)
  }

  return (
    <section className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 mb-4">
      <div className="mb-6">
        <span className="font-[family-name:var(--font-display)] font-bold text-[48px] text-[#DDD4C4] leading-none block">
          03
        </span>
        <h2 className="font-[family-name:var(--font-display)] font-medium text-[24px] text-[#1A1510] mt-1">
          Product Images
        </h2>
        <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] mt-1">
          High-quality images drive more sales.
        </p>
      </div>

      {/* DROP ZONE */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
          isDragging
            ? 'border-[#C8963A] bg-[#FDF5E6]'
            : 'border-[#DDD4C4] bg-[#FDFAF6] hover:border-[#C8963A] hover:bg-[#FDF5E6]'
        }`}
      >
        <Upload size={32} className="text-[#9C8E80] mx-auto mb-2" />
        <p className="font-[family-name:var(--font-body)] text-[16px] text-[#6B5E4E]">
          Drop images here or click to upload
        </p>
        <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-1">
          JPG, PNG, WebP · Max 5MB each · Up to 8 images
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            validateAndAddFiles(e.target.files)
            e.target.value = ''
          }}
        />
      </div>

      {/* THUMBNAIL GRID */}
      {images.length > 0 && (
        <div className="mt-4">
          <div className="flex flex-wrap gap-3">
            {previewUrls.map((url, index) => (
              <div
                key={`${images[index]?.name}-${index}`}
                className="relative w-[96px] h-[96px] rounded-lg overflow-hidden group border border-[#DDD4C4]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={`Product image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <button
                    onClick={(e) => { e.stopPropagation(); removeImage(index) }}
                    className="w-7 h-7 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <X size={14} className="text-[#C43B3B]" />
                  </button>
                </div>
                {/* Drag handle */}
                <div className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <GripVertical size={14} className="text-white drop-shadow" />
                </div>
                {/* MAIN badge on first image */}
                {index === 0 && (
                  <div className="absolute top-1 right-1 bg-[#C8963A] text-[#0D0B08] px-1.5 py-0.5 rounded font-[family-name:var(--font-heading)] font-semibold text-[9px] uppercase tracking-wider">
                    Main
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-2">
            {images.length}/8 images
          </p>
        </div>
      )}
    </section>
  )
}
