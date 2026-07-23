
'use client'

import { GeminiKeyManager } from '@/components/seller/GeminiKeyManager'
import React, { useState, useRef } from 'react'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { Tabs } from '@/components/ui/Tabs'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Toggle } from '@/components/ui/Toggle'
import { useToast } from '@/components/ui/Toast'
import { Upload, X, Image as ImageIcon } from 'lucide-react'

function StoreIdentityTab() {
  const { toast } = useToast()
  const [storeName, setStoreName] = useState('Origins PK')
  const [description, setDescription] = useState('We source premium fabrics and handcrafted goods from local Pakistani artisans. Every product is a story of craftsmanship, heritage, and timeless quality. Based in Lahore, we have been serving customers across Pakistan since 2022.')
  const [instagram, setInstagram] = useState('@originspk')
  const [whatsapp, setWhatsapp] = useState('+92 300 1234567')

  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [bannerPreview, setBannerPreview] = useState<string | null>(null)
  const logoInputRef = useRef<HTMLInputElement>(null)
  const bannerInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'banner') => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      if (type === 'logo') setLogoPreview(url)
      else setBannerPreview(url)
    }
  }

  const handleSave = () => {
    toast({
      variant: 'success',
      title: 'Settings saved successfully',
      description: 'Your store identity has been updated.',
    })
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div className="space-y-4">
        <h3 className="font-[family-name:var(--font-display)] font-medium text-[20px] text-[#1A1510]">Basic Info</h3>
        <Input
          label="Store Name"
          value={storeName}
          onChange={(e) => setStoreName(e.target.value)}
          placeholder="e.g. Origins PK"
        />
        <div>
          <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
            Store Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full p-4 rounded-[4px] bg-[#FDFAF6] border border-[#DDD4C4] focus:border-[#C8963A] focus:ring-1 focus:ring-[#C8963A] font-[family-name:var(--font-body)] transition-all duration-200 outline-none resize-none"
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-[family-name:var(--font-display)] font-medium text-[20px] text-[#1A1510]">Store Assets</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Logo Upload */}
          <div>
            <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
              Store Logo (1:1)
            </label>
            <div
              className="border-2 border-dashed border-[#DDD4C4] rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#EFE9DE] transition-colors relative h-[200px]"
              onClick={() => !logoPreview && logoInputRef.current?.click()}
            >
              {logoPreview ? (
                <div className="relative w-full h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logoPreview} alt="Logo" className="w-full h-full object-contain rounded-md" />
                  <button
                    onClick={(e) => { e.stopPropagation(); setLogoPreview(null); }}
                    className="absolute -top-2 -right-2 bg-[#C43B3B] text-white rounded-full p-1 shadow-md hover:bg-[#A33131]"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="text-[#C8963A] mb-3" size={32} />
                  <span className="font-[family-name:var(--font-heading)] text-[13px] font-semibold text-[#1A1510] mb-1">Click to upload logo</span>
                  <span className="font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E]">SVG, PNG, JPG (max. 2MB)</span>
                </>
              )}
              <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'logo')} />
            </div>
          </div>

          {/* Banner Upload */}
          <div>
            <label className="block mb-1.5 font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
              Store Banner (16:9)
            </label>
            <div
              className="border-2 border-dashed border-[#DDD4C4] rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#EFE9DE] transition-colors relative h-[200px]"
              onClick={() => !bannerPreview && bannerInputRef.current?.click()}
            >
              {bannerPreview ? (
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={bannerPreview} alt="Banner" className="w-full h-full object-cover rounded-md" />
                  <button
                    onClick={(e) => { e.stopPropagation(); setBannerPreview(null); }}
                    className="absolute -top-2 -right-2 bg-[#C43B3B] text-white rounded-full p-1 shadow-md hover:bg-[#A33131]"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <ImageIcon className="text-[#C8963A] mb-3" size={32} />
                  <span className="font-[family-name:var(--font-heading)] text-[13px] font-semibold text-[#1A1510] mb-1">Click to upload banner</span>
                  <span className="font-[family-name:var(--font-body)] text-[12px] text-[#6B5E4E]">SVG, PNG, JPG (max. 5MB)</span>
                </>
              )}
              <input type="file" ref={bannerInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'banner')} />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-[family-name:var(--font-display)] font-medium text-[20px] text-[#1A1510]">Social Links</h3>
        <Input
          label="Instagram Profile"
          value={instagram}
          onChange={(e) => setInstagram(e.target.value)}
          placeholder="@yourstore"
        />
        <Input
          label="WhatsApp Number"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          placeholder="+92 3XX XXXXXXX"
        />
      </div>

      <div className="pt-4 border-t border-[#DDD4C4]">
        <Button variant="primary" onClick={handleSave}>
          Save Changes
        </Button>
      </div>
    </div>
  )
}

function PaymentTab() {
  const { toast } = useToast()
  const [jazzCash, setJazzCash] = useState('03001234567')
  const [easyPaisa, setEasyPaisa] = useState('')

  const handleSave = () => {
    toast({
      variant: 'success',
      title: 'Payment info updated',
    })
  }

  return (
    <div className="space-y-6 max-w-xl">
      <Input
        label="JazzCash Mobile Account Number"
        value={jazzCash}
        onChange={(e) => setJazzCash(e.target.value)}
        placeholder="03XX XXXXXXX"
      />
      <Input
        label="EasyPaisa Mobile Account Number"
        value={easyPaisa}
        onChange={(e) => setEasyPaisa(e.target.value)}
        placeholder="03XX XXXXXXX"
      />
      <div className="pt-4 border-t border-[#DDD4C4]">
        <Button variant="primary" onClick={handleSave}>
          Update Payment Info
        </Button>
      </div>
    </div>
  )
}

function NotificationsTab() {
  const { toast } = useToast()
  const [prefs, setPrefs] = useState({
    newOrder: true,
    dispatched: true,
    returns: true,
    payout: true,
    promos: false,
  })

  const handleSave = () => {
    toast({
      variant: 'success',
      title: 'Preferences saved',
    })
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border border-[#DDD4C4] rounded-lg bg-[#FDFAF6]">
          <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">New order received</span>
          <Toggle checked={prefs.newOrder} onChange={(v) => setPrefs({ ...prefs, newOrder: v })} />
        </div>
        <div className="flex items-center justify-between p-4 border border-[#DDD4C4] rounded-lg bg-[#FDFAF6]">
          <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">Order dispatched by buyer</span>
          <Toggle checked={prefs.dispatched} onChange={(v) => setPrefs({ ...prefs, dispatched: v })} />
        </div>
        <div className="flex items-center justify-between p-4 border border-[#DDD4C4] rounded-lg bg-[#FDFAF6]">
          <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">Return request received</span>
          <Toggle checked={prefs.returns} onChange={(v) => setPrefs({ ...prefs, returns: v })} />
        </div>
        <div className="flex items-center justify-between p-4 border border-[#DDD4C4] rounded-lg bg-[#FDFAF6]">
          <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">Payout processed</span>
          <Toggle checked={prefs.payout} onChange={(v) => setPrefs({ ...prefs, payout: v })} />
        </div>
        <div className="flex items-center justify-between p-4 border border-[#DDD4C4] rounded-lg bg-[#FDFAF6]">
          <span className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">Promotional emails</span>
          <Toggle checked={prefs.promos} onChange={(v) => setPrefs({ ...prefs, promos: v })} />
        </div>
      </div>
      <div className="pt-4 border-t border-[#DDD4C4]">
        <Button variant="primary" onClick={handleSave}>
          Save Preferences
        </Button>
      </div>
    </div>
  )
}

export default function SettingsPage() {
  const tabs = [
    { id: 'identity', label: 'Store Identity', content: <StoreIdentityTab /> },
    { id: 'payment', label: 'Payment', content: <PaymentTab /> },
    { id: 'notifications', label: 'Notifications', content: <NotificationsTab /> },
    { 
      id: 'ai', 
      label: 'AI Features', 
      content: (
        <GeminiKeyManager
          onKeyChange={(hasKey) => {
            console.log('Gemini key status:', hasKey)
          }}
        />
      ) 
    },
  ]

  return (
    <>
      <DashboardHeader title="Settings" />
      <div className="p-6">
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-5">
          <Tabs tabs={tabs} defaultTab="identity" />
        </div>
      </div>
    </>
  )
}
