'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { useToast } from '@/components/ui/Toast'
import { RadioGroup } from '@/components/ui/RadioGroup'

import { BasicInfoSection } from '@/components/product/upload/BasicInfoSection'
import { DescriptionSection } from '@/components/product/upload/DescriptionSection'
import { ImagesSection } from '@/components/product/upload/ImagesSection'
import { PricingSection } from '@/components/product/upload/PricingSection'
import { VariantsSection, Variant } from '@/components/product/upload/VariantsSection'
import { SEOSection } from '@/components/product/upload/SEOSection'
import { GeminiKeyManager, useGeminiKey } from '@/components/seller/GeminiKeyManager'
import { saveCustomProduct } from '@/lib/data/products'

export default function NewProductPage() {
  const router = useRouter()
  const { user } = useUser()
  const { toast } = useToast()
  const { hasKey: hasGeminiKey } = useGeminiKey()
  const [showGeminiModal, setShowGeminiModal] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: '',
    subcategory: '',
    description: '',
    price: '',
    comparePrice: '',
    sku: '',
    weight: '',
    metaTitle: '',
    metaDescription: '',
    status: 'draft',
  })
  
  const [images, setImages] = useState<File[]>([])
  const [variants, setVariants] = useState<Variant[]>([])
  
  const [isGenerating, setIsGenerating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [aiSummary, setAiSummary] = useState('')
  const [lastSaved, setLastSaved] = useState<string | null>(null)
  const [previewImage, setPreviewImage] = useState<string | null>(null)

  useEffect(() => {
    if (images.length > 0) {
      const url = URL.createObjectURL(images[0])
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPreviewImage(url)
      return () => URL.revokeObjectURL(url)
    } else {

      setPreviewImage(null)
    }
  }, [images])

  // Auto-save simulation
  useEffect(() => {
    const interval = setInterval(() => {
      if (formData.title.length > 0) {
        setLastSaved('just now')
        setTimeout(() => setLastSaved('1 min ago'), 60000)
      }
    }, 30000)
    return () => clearInterval(interval)
  }, [formData.title])

  const handleFieldChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleAiGenerate = async () => {
    if (!aiSummary.trim()) return

    // Always read fresh from localStorage in case it was just removed (Test 5)
    const currentKey = localStorage.getItem('rp_gemini_key')

    if (!currentKey) {
      toast({ 
        title: 'API Key Missing', 
        description: 'Please connect your Gemini API key in Dashboard → Settings → AI Features first.', 
        variant: 'error' 
      })
      setShowGeminiModal(true)
      return
    }
    
    setIsGenerating(true)
    try {
      const response = await fetch('/api/ai/generate-description', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_summary: aiSummary,
          category: formData.category,
          gemini_key: currentKey
        }),
      })

      if (response.status === 401) {
        toast({ title: 'Invalid Key', description: 'Gemini key invalid or expired. Please reconnect in Settings → AI Features.', variant: 'error' })
        return
      }
  
      if (!response.ok) {
        const errData = await response.json().catch(() => ({ error: 'Generation failed' }))
        toast({ title: 'Generation Failed', description: errData.error || 'AI unavailable. Please write manually.', variant: 'error' })
        return
      }
  
      const data = await response.json()
      setFormData(prev => ({
        ...prev,
        description: data.description || '',
        metaTitle: data.meta_title || '',
        metaDescription: data.meta_description || '',
      }))
      toast({ title: 'Success', description: 'AI description generated! Review and edit as needed.', variant: 'success' })
    } catch {
      toast({ 
        title: 'Connection Error', 
        description: 'Could not reach the server. Check your internet connection.',
        variant: 'error' 
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSave = async (status: string) => {
    if (!formData.title || !formData.price) {
      toast({
        title: 'Error',
        description: 'Please fill in the product title and price.',
        variant: 'error',
      })
      return
    }

    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200))
    
    const newProduct = {
      id: Date.now().toString(),
      title: formData.title,
      brand: user?.fullName || 'Retail Puzzle',
      price: parseFloat(formData.price) || 0,
      comparePrice: formData.comparePrice ? parseFloat(formData.comparePrice) : undefined,
      category: formData.category || 'fashion',
      slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      rating: 5.0,
      reviewCount: 0,
      isNew: true,
      isSale: formData.comparePrice ? true : false,
      inStock: true,
      stockCount: 10,
      storeSlug: (user?.fullName || 'Retail Puzzle').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      sellerId: user?.id || 'retail-puzzle-seller-id',
    }

    // Save product to localStorage
    if (typeof window !== 'undefined') {
      saveCustomProduct(newProduct)
    }

    setFormData(prev => ({ ...prev, status }))
    setIsSaving(false)
    toast({
      title: 'Success',
      description: `Product "${formData.title}" ${status === 'active' ? 'published' : 'saved as draft'} successfully.`,
      variant: 'success'
    })
    
    // Redirect to products list
    setTimeout(() => {
      router.push('/dashboard/seller/products')
    }, 1000)
  }

  // Generate a dynamic gradient background for the preview card based on category
  const getGradient = (category: string) => {
    switch (category) {
      case 'fashion': return 'from-[#FFD1DC] to-[#E6E6FA]'
      case 'electronics': return 'from-[#B0E0E6] to-[#F0F8FF]'
      case 'beauty': return 'from-[#FFE4E1] to-[#FFF0F5]'
      case 'home': return 'from-[#F5DEB3] to-[#FFF8DC]'
      case 'jewelry': return 'from-[#E6E6FA] to-[#F0FFFF]'
      default: return 'from-[#F8F4EE] to-[#EFE9DE]'
    }
  }

  return (
    <>
      <DashboardHeader title="Add New Product" />
      
      <div className="p-6">
        <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto">
          
          {/* LEFT COLUMN - Form Sections (65%) */}
          <div className="lg:w-[65%] w-full">
            <BasicInfoSection 
              formData={{
                title: formData.title,
                slug: formData.slug,
                category: formData.category,
                subcategory: formData.subcategory
              }} 
              onChange={handleFieldChange} 
            />
            
            <DescriptionSection 
              description={formData.description}
              onChange={(value) => handleFieldChange('description', value)}
              onAiGenerate={handleAiGenerate}
              isGenerating={isGenerating}
              aiSummary={aiSummary}
              onAiSummaryChange={setAiSummary}
              category={formData.category}
              hasGeminiKey={hasGeminiKey}
              onConnectGemini={() => setShowGeminiModal(true)}
            />
            
            <ImagesSection 
              images={images}
              onChange={setImages}
              onError={(msg) => toast({ title: 'Upload Error', description: msg, variant: 'error' })}
            />
            
            <PricingSection 
              formData={{
                price: formData.price,
                comparePrice: formData.comparePrice,
                sku: formData.sku,
                weight: formData.weight
              }}
              onChange={handleFieldChange}
            />
            
            <VariantsSection 
              variants={variants}
              onChange={setVariants}
            />
            
            <SEOSection 
              metaTitle={formData.metaTitle}
              metaDescription={formData.metaDescription}
              slug={formData.slug}
              onChange={handleFieldChange}
            />
          </div>

          {/* RIGHT COLUMN - Sticky Preview & Publish Actions (35%) */}
          <div className="lg:w-[35%] w-full space-y-4">
            <div className="sticky top-24">
              
              {/* PREVIEW CARD */}
              <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5 mb-4">
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[12px] uppercase text-[#9C8E80] mb-3">
                  Preview
                </h3>
                
                {/* Product Card Design */}
                <div className="bg-white rounded-xl overflow-hidden border border-[#EFE9DE]">
                  <div className={`aspect-[4/5] bg-gradient-to-br ${getGradient(formData.category)} flex items-center justify-center relative`}>
                    {previewImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-[family-name:var(--font-heading)] text-[#9C8E80] text-sm font-medium">No Image</span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="font-[family-name:var(--font-heading)] text-[12px] uppercase tracking-wider text-[#9C8E80] mb-1">
                      Your Store
                    </p>
                    <h4 className="font-[family-name:var(--font-display)] font-semibold text-[18px] text-[#1A1510] line-clamp-2 min-h-[50px] mb-2">
                      {formData.title || 'Product Title'}
                    </h4>
                    <div className="flex items-baseline gap-2">
                      <span className="font-[family-name:var(--font-body)] font-bold text-[18px] text-[#C8963A]">
                        PKR {formData.price ? parseFloat(formData.price).toLocaleString() : '0'}
                      </span>
                      {formData.comparePrice && (
                        <span className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80] line-through">
                          {parseFloat(formData.comparePrice).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* PUBLISH ACTIONS */}
              <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5">
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[12px] uppercase text-[#9C8E80] mb-3">
                  Status
                </h3>
                
                <div className="mb-6">
                  <RadioGroup
                    name="status"
                    value={formData.status}
                    onChange={(val) => handleFieldChange('status', val)}
                    options={[
                      { value: 'draft', label: 'Draft (save privately, not visible)' },
                      { value: 'active', label: 'Active (publish immediately)' }
                    ]}
                  />
                </div>

                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => handleSave('draft')}
                    isLoading={isSaving && formData.status === 'draft'}
                  >
                    Save As Draft
                  </Button>
                  <Button 
                    variant="primary" 
                    className="w-full"
                    onClick={() => handleSave('active')}
                    isLoading={isSaving && formData.status === 'active'}
                  >
                    Publish Product
                  </Button>
                </div>

                {lastSaved && (
                  <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] text-center mt-3">
                    Draft auto-saved {lastSaved}
                  </p>
                )}
              </div>

            </div>
          </div>
          
        </div>
      </div>

      {/* Gemini Connection Modal */}
      <Modal
        isOpen={showGeminiModal}
        onClose={() => setShowGeminiModal(false)}
        title="Connect AI Account"
      >
        <GeminiKeyManager onKeyChange={(hasKey) => {
          if (hasKey) {
            setTimeout(() => setShowGeminiModal(false), 1500)
          }
        }} />
      </Modal>
    </>
  )
}
