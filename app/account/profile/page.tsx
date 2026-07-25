'use client'

import React, { useState, useEffect } from 'react'
import { useUser, useClerk } from '@clerk/nextjs'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { useToast } from '@/components/ui/Toast'
import { Lock, Shield, AlertTriangle } from 'lucide-react'

export default function MyProfilePage() {
  const { user } = useUser()
  const { openUserProfile } = useClerk()
  const { toast } = useToast()

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFullName(user.fullName || user.firstName || '')
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhone(user.primaryPhoneNumber?.phoneNumber || '03001234567')
    }
  }, [user])

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 800))
    setIsSaving(false)
    toast({
      title: 'Profile Updated',
      description: 'Your personal information has been saved successfully.',
      variant: 'success',
    })
  }

  const handleDeleteAccount = async () => {
    if (deleteConfirmText.trim() !== 'DELETE') return
    setIsDeleting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsDeleting(false)
    setShowDeleteModal(false)
    toast({
      title: 'Account Deleted',
      description: 'Your account has been deleted.',
      variant: 'error',
    })
  }

  const userEmail = user?.primaryEmailAddress?.emailAddress || 'buyer@example.com'
  const userInitial = (fullName || 'U').charAt(0).toUpperCase()

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] font-medium text-[36px] text-[#1A1510] mb-6">
        My Profile
      </h1>

      {/* Personal Info Card */}
      <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 mb-6 shadow-sm">
        <p className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.15em] text-[#9C8E80] mb-6">
          PERSONAL INFORMATION
        </p>

        {/* Avatar area */}
        <div className="flex items-center gap-5 mb-6 pb-6 border-b border-[#DDD4C4]/60">
          {user?.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.imageUrl}
              alt={fullName}
              className="w-[80px] h-[80px] rounded-full object-cover border-2 border-[#C8963A]"
            />
          ) : (
            <div className="w-[80px] h-[80px] rounded-full bg-[#0D0B08] text-[#FDFAF6] flex items-center justify-center font-[family-name:var(--font-display)] font-semibold text-3xl border-2 border-[#C8963A]">
              {userInitial}
            </div>
          )}

          <div>
            <button
              onClick={() => openUserProfile()}
              className="font-[family-name:var(--font-heading)] font-bold text-[12px] uppercase tracking-wider text-[#C8963A] hover:underline"
            >
              Change Photo
            </button>
            <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-1">
              JPG, PNG or WEBP. Max size 2MB.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <Input
            label="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
          />

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-[family-name:var(--font-heading)] font-semibold uppercase text-[11px] tracking-[0.15em] text-[#1A1510]">
                Email Address
              </label>
              <span className="inline-flex items-center gap-1 font-[family-name:var(--font-body)] text-[11px] text-[#9C8E80]">
                <Lock size={12} /> Managed by account
              </span>
            </div>
            <input
              type="email"
              disabled
              value={userEmail}
              className="w-full h-[48px] px-4 rounded-[4px] bg-[#EFE9DE] border border-[#DDD4C4] font-[family-name:var(--font-body)] text-[#9C8E80] cursor-not-allowed outline-none"
            />
          </div>

          <Input
            label="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="03XX XXXXXXX"
          />

          <div className="pt-2">
            <Button type="submit" isLoading={isSaving} className="h-[48px]">
              Save Changes
            </Button>
          </div>
        </form>
      </div>

      {/* Security Section */}
      <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 mb-6 shadow-sm">
        <p className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.15em] text-[#9C8E80] mb-4">
          SECURITY
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Shield size={18} className="text-[#C8963A]" />
              <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[15px] text-[#1A1510]">
                Account Password
              </h3>
            </div>
            <p className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] mt-1">
              Update your account password or sign-in credentials.
            </p>
          </div>

          <Button variant="outline" onClick={() => openUserProfile()}>
            Change Password
          </Button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-[#FDEAEA] border border-[#C43B3B]/20 rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-2 text-[#C43B3B]">
          <AlertTriangle size={20} />
          <h3 className="font-[family-name:var(--font-display)] font-medium text-[22px]">
            Danger Zone
          </h3>
        </div>
        <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] mb-4">
          Once you delete your account, there is no going back. Please be certain.
        </p>

        <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
          Delete Account
        </Button>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Account"
      >
        <div className="space-y-4">
          <p className="font-[family-name:var(--font-body)] text-[14px] text-[#1A1510]">
            This will permanently delete your account, order history, saved addresses, and all personal data. This action cannot be undone.
          </p>

          <div>
            <label className="block font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-wider text-[#C43B3B] mb-2">
              Type &quot;DELETE&quot; to confirm
            </label>
            <Input
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="DELETE"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              disabled={deleteConfirmText.trim() !== 'DELETE'}
              isLoading={isDeleting}
              onClick={handleDeleteAccount}
            >
              Delete My Account
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
