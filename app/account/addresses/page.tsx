'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Modal } from '@/components/ui/Modal'
import { Checkbox } from '@/components/ui/Checkbox'
import { useToast } from '@/components/ui/Toast'
import { MapPin, Plus, Edit2, Trash2, CheckCircle2 } from 'lucide-react'

export interface Address {
  id: string
  label: string
  fullName: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  province: string
  postalCode?: string
  isDefault: boolean
}

const ADDRESSES_KEY = 'rp_addresses'

const PROVINCES = [
  { value: 'Punjab', label: 'Punjab' },
  { value: 'Sindh', label: 'Sindh' },
  { value: 'Khyber Pakhtunkhwa', label: 'Khyber Pakhtunkhwa' },
  { value: 'Balochistan', label: 'Balochistan' },
  { value: 'Islamabad Capital Territory', label: 'Islamabad Capital Territory' },
  { value: 'Azad Jammu & Kashmir', label: 'Azad Jammu & Kashmir' },
  { value: 'Gilgit-Baltistan', label: 'Gilgit-Baltistan' },
]

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Home',
    fullName: 'Azan Ali',
    phone: '03001234567',
    addressLine1: 'House 14, Street 5, Gulshan Colony',
    city: 'Rawalpindi',
    province: 'Punjab',
    postalCode: '46000',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Office',
    fullName: 'Azan Ali',
    phone: '03219876543',
    addressLine1: 'Suite 402, Evacuee Trust Complex, F-5/1',
    city: 'Islamabad',
    province: 'Islamabad Capital Territory',
    postalCode: '44000',
    isDefault: false,
  },
]

export function getStoredAddresses(): Address[] {
  if (typeof window === 'undefined') return DEFAULT_ADDRESSES
  try {
    const stored = localStorage.getItem(ADDRESSES_KEY)
    if (!stored) {
      localStorage.setItem(ADDRESSES_KEY, JSON.stringify(DEFAULT_ADDRESSES))
      return DEFAULT_ADDRESSES
    }
    return JSON.parse(stored)
  } catch {
    return DEFAULT_ADDRESSES
  }
}

export function saveStoredAddresses(addresses: Address[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses))
}

export default function AddressesPage() {
  const { toast } = useToast()
  const [addresses, setAddresses] = useState<Address[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)

  // Form State
  const [formLabel, setFormLabel] = useState('Home')
  const [formFullName, setFormFullName] = useState('')
  const [formPhone, setFormPhone] = useState('')
  const [formAddressLine1, setFormAddressLine1] = useState('')
  const [formAddressLine2, setFormAddressLine2] = useState('')
  const [formCity, setFormCity] = useState('')
  const [formProvince, setFormProvince] = useState('Punjab')
  const [formPostalCode, setFormPostalCode] = useState('')
  const [formIsDefault, setFormIsDefault] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAddresses(getStoredAddresses())
  }, [])

  const resetForm = () => {
    setFormLabel('Home')
    setFormFullName('')
    setFormPhone('')
    setFormAddressLine1('')
    setFormAddressLine2('')
    setFormCity('')
    setFormProvince('Punjab')
    setFormPostalCode('')
    setFormIsDefault(false)
    setErrors({})
    setEditingAddress(null)
  }

  const handleOpenCreateModal = () => {
    resetForm()
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (addr: Address) => {
    setEditingAddress(addr)
    setFormLabel(addr.label)
    setFormFullName(addr.fullName)
    setFormPhone(addr.phone)
    setFormAddressLine1(addr.addressLine1)
    setFormAddressLine2(addr.addressLine2 || '')
    setFormCity(addr.city)
    setFormProvince(addr.province)
    setFormPostalCode(addr.postalCode || '')
    setFormIsDefault(addr.isDefault)
    setErrors({})
    setIsModalOpen(true)
  }

  const handleSetDefault = (id: string) => {
    const updated = addresses.map((a) => ({
      ...a,
      isDefault: a.id === id,
    }))
    setAddresses(updated)
    saveStoredAddresses(updated)
    toast({
      title: 'Default Address Updated',
      description: 'Your default delivery address has been updated.',
      variant: 'success',
    })
  }

  const handleDelete = (id: string) => {
    const updated = addresses.filter((a) => a.id !== id)
    // If deleted address was default and remaining addresses exist, make first one default
    if (updated.length > 0 && !updated.some((a) => a.isDefault)) {
      updated[0].isDefault = true
    }
    setAddresses(updated)
    saveStoredAddresses(updated)
    toast({
      title: 'Address Deleted',
      description: 'Address has been removed from your saved list.',
      variant: 'default',
    })
  }

  const validateForm = () => {
    const e: Record<string, string> = {}
    if (!formFullName.trim()) e.fullName = 'Full name is required'
    if (!formPhone.trim()) e.phone = 'Phone number is required'
    if (!formAddressLine1.trim()) e.addressLine1 = 'Address line 1 is required'
    if (!formCity.trim()) e.city = 'City is required'
    if (!formProvince) e.province = 'Province is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    let updated: Address[]

    if (editingAddress) {
      // Edit existing
      updated = addresses.map((a) => {
        if (a.id === editingAddress.id) {
          return {
            ...a,
            label: formLabel,
            fullName: formFullName,
            phone: formPhone,
            addressLine1: formAddressLine1,
            addressLine2: formAddressLine2,
            city: formCity,
            province: formProvince,
            postalCode: formPostalCode,
            isDefault: formIsDefault,
          }
        }
        return formIsDefault ? { ...a, isDefault: false } : a
      })
    } else {
      // Create new
      const newAddress: Address = {
        id: `addr-${Date.now()}`,
        label: formLabel,
        fullName: formFullName,
        phone: formPhone,
        addressLine1: formAddressLine1,
        addressLine2: formAddressLine2,
        city: formCity,
        province: formProvince,
        postalCode: formPostalCode,
        isDefault: formIsDefault || addresses.length === 0,
      }

      if (newAddress.isDefault) {
        updated = addresses.map((a) => ({ ...a, isDefault: false }))
        updated.push(newAddress)
      } else {
        updated = [...addresses, newAddress]
      }
    }

    setAddresses(updated)
    saveStoredAddresses(updated)
    setIsModalOpen(false)
    resetForm()

    toast({
      title: editingAddress ? 'Address Updated' : 'Address Saved',
      description: 'Your delivery address has been saved.',
      variant: 'success',
    })
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-display)] font-medium text-[36px] text-[#1A1510]">
            Saved Addresses
          </h1>
          <p className="font-[family-name:var(--font-body)] text-[14px] text-[#9C8E80]">
            Manage your delivery locations for faster checkout.
          </p>
        </div>

        <Button variant="outline" onClick={handleOpenCreateModal} className="flex items-center gap-1.5">
          <Plus size={16} /> Add New Address
        </Button>
      </div>

      {addresses.length === 0 ? (
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl py-16 px-4 flex flex-col items-center justify-center text-center">
          <MapPin size={56} className="text-[#DDD4C4] mb-4" />
          <h2 className="font-[family-name:var(--font-display)] font-medium text-[28px] text-[#1A1510] mb-2">
            No saved addresses
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[16px] text-[#9C8E80] mb-6 max-w-sm">
            Add a shipping address to speed up your checkout process.
          </p>
          <Button onClick={handleOpenCreateModal}>Add Address</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`bg-[#FDFAF6] border rounded-xl p-5 relative flex flex-col justify-between transition-all duration-200 ${
                addr.isDefault ? 'border-[#C8963A] shadow-sm' : 'border-[#DDD4C4]'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-[family-name:var(--font-heading)] font-bold text-[15px] text-[#1A1510]">
                    {addr.label}
                  </span>

                  {addr.isDefault && (
                    <span className="font-[family-name:var(--font-heading)] font-bold text-[10px] uppercase text-[#0D0B08] bg-[#C8963A] px-2.5 py-0.5 rounded-full">
                      DEFAULT
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="space-y-1 font-[family-name:var(--font-body)] text-[14px]">
                  <p className="font-semibold text-[#1A1510]">{addr.fullName}</p>
                  <p className="text-[#6B5E4E]">{addr.phone}</p>
                  <p className="text-[#6B5E4E] mt-2">{addr.addressLine1}</p>
                  {addr.addressLine2 && <p className="text-[#6B5E4E]">{addr.addressLine2}</p>}
                  <p className="text-[#9C8E80] text-[13px] pt-1">
                    {addr.city}, {addr.province} {addr.postalCode ? `· ${addr.postalCode}` : ''}
                  </p>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="mt-5 pt-3 border-t border-[#DDD4C4]/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEditModal(addr)}
                    className="inline-flex items-center gap-1 font-[family-name:var(--font-body)] text-[13px] text-[#6B5E4E] hover:text-[#1A1510] transition-colors"
                  >
                    <Edit2 size={14} /> Edit
                  </button>

                  <span className="text-[#DDD4C4]">•</span>

                  <button
                    onClick={() => handleDelete(addr.id)}
                    className="inline-flex items-center gap-1 font-[family-name:var(--font-body)] text-[13px] text-[#C43B3B] hover:underline transition-colors"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>

                {!addr.isDefault && (
                  <button
                    onClick={() => handleSetDefault(addr.id)}
                    className="inline-flex items-center gap-1 font-[family-name:var(--font-body)] text-[12px] text-[#C8963A] hover:underline"
                  >
                    <CheckCircle2 size={14} /> Set Default
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Address Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          resetForm()
        }}
        title={editingAddress ? 'Edit Address' : 'Add New Address'}
      >
        <form onSubmit={handleSaveAddress} className="space-y-4">
          <div className="grid grid-cols-3 gap-2 mb-2">
            {['Home', 'Office', 'Other'].map((lbl) => (
              <button
                type="button"
                key={lbl}
                onClick={() => setFormLabel(lbl)}
                className={`py-2 rounded font-[family-name:var(--font-body)] text-[13px] border transition-all ${
                  formLabel === lbl
                    ? 'border-[#C8963A] bg-[#FDF5E6] text-[#C8963A] font-semibold'
                    : 'border-[#DDD4C4] text-[#6B5E4E]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <Input
            label="Full Name *"
            value={formFullName}
            onChange={(e) => setFormFullName(e.target.value)}
            placeholder="Muhammad Ali"
            error={errors.fullName}
          />

          <Input
            label="Phone Number *"
            value={formPhone}
            onChange={(e) => setFormPhone(e.target.value)}
            placeholder="03XX XXXXXXX"
            error={errors.phone}
          />

          <Input
            label="Address Line 1 *"
            value={formAddressLine1}
            onChange={(e) => setFormAddressLine1(e.target.value)}
            placeholder="House/Flat No, Street, Area"
            error={errors.addressLine1}
          />

          <Input
            label="Address Line 2"
            value={formAddressLine2}
            onChange={(e) => setFormAddressLine2(e.target.value)}
            placeholder="Landmark, Suite (optional)"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="City *"
              value={formCity}
              onChange={(e) => setFormCity(e.target.value)}
              placeholder="Lahore"
              error={errors.city}
            />

            <Select
              label="Province *"
              options={PROVINCES}
              value={formProvince}
              onChange={setFormProvince}
              error={errors.province}
            />
          </div>

          <Input
            label="Postal Code"
            value={formPostalCode}
            onChange={(e) => setFormPostalCode(e.target.value)}
            placeholder="54000 (optional)"
          />

          <div className="pt-2">
            <Checkbox
              id="isDefault"
              label="Set as default shipping address"
              checked={formIsDefault}
              onChange={(checked) => setFormIsDefault(checked)}
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#DDD4C4]/60">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setIsModalOpen(false)
                resetForm()
              }}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editingAddress ? 'Save Changes' : 'Save Address'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
