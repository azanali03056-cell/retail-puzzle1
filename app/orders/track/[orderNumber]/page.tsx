'use client'

import React, { use, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { SAMPLE_ORDERS, Order } from '@/lib/data/orders'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileNav } from '@/components/layout/MobileNav'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import {
  ShoppingCart,
  CheckCircle2,
  Package,
  Truck,
  Home,
  MessageCircle,
  ExternalLink,
  Search,
  RotateCcw,
} from 'lucide-react'

const CARRIER_URLS: Record<string, string> = {
  TCS: 'https://www.tcs.com.pk/tracking',
  Leopard: 'https://leopardscourier.com/leopards-tracking',
  'M&P': 'https://www.mulphyco.com/track-shipment',
  PostEx: 'https://postex.pk/tracking',
  BlueEx: 'https://blueex.pk/tracker',
}

const STAGES = [
  { key: 'pending', label: 'Order Placed', icon: ShoppingCart },
  { key: 'confirmed', label: 'Order Confirmed', icon: CheckCircle2 },
  { key: 'processing', label: 'Seller Preparing', icon: Package },
  { key: 'dispatched', label: 'Out for Delivery', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: Home },
]

const STATUS_ORDER = ['pending', 'confirmed', 'processing', 'dispatched', 'delivered']

export default function OrderTrackingPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>
}) {
  const router = useRouter()
  const { orderNumber } = use(params)

  const [lookupOrderNumber, setLookupOrderNumber] = useState('')
  const [lookupPhone, setLookupPhone] = useState('')
  const [lookupError, setLookupError] = useState('')

  // Find order in SAMPLE_ORDERS (for demo, default to RP-20250622-0104 if orderNumber matches or as fallback)
  const foundOrder = SAMPLE_ORDERS.find(
    (o) => o.orderNumber.toLowerCase() === orderNumber.toLowerCase()
  )

  // Demo fallback order if specific ID requested isn't found
  const order: Order | undefined = foundOrder || (orderNumber.startsWith('RP-') ? SAMPLE_ORDERS[1] : undefined)

  const formatPrice = (p: number) => `PKR ${p.toLocaleString('en-PK')}`
  const formatDate = (iso?: string) => {
    if (!iso) return ''
    return new Date(iso).toLocaleDateString('en-PK', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault()
    if (!lookupOrderNumber.trim()) {
      setLookupError('Please enter an order number')
      return
    }
    setLookupError('')
    router.push(`/orders/track/${lookupOrderNumber.trim()}`)
  }

  const currentIdx = order ? STATUS_ORDER.indexOf(order.status) : -1

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE] pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          {/* Lookup Form if no order found */}
          {!order ? (
            <div className="max-w-md mx-auto mt-12 bg-[#FDFAF6] border border-[#DDD4C4] rounded-2xl p-8 text-center shadow-sm">
              <div className="w-16 h-16 rounded-full bg-[#C8963A]/10 text-[#C8963A] flex items-center justify-center mx-auto mb-4">
                <Search size={28} />
              </div>
              <h1 className="font-[family-name:var(--font-display)] font-medium text-[36px] text-[#1A1510] mb-2">
                Track Your Order
              </h1>
              <p className="font-[family-name:var(--font-body)] text-[15px] text-[#9C8E80] mb-6">
                Enter your order number and phone number to track your shipment in real time.
              </p>

              <form onSubmit={handleLookup} className="space-y-4 text-left">
                <Input
                  label="Order Number"
                  placeholder="RP-20250622-0104"
                  value={lookupOrderNumber}
                  onChange={(e) => setLookupOrderNumber(e.target.value)}
                  error={lookupError}
                />
                <Input
                  label="Phone Number"
                  placeholder="03XX XXXXXXX"
                  value={lookupPhone}
                  onChange={(e) => setLookupPhone(e.target.value)}
                />
                <Button type="submit" className="w-full h-[48px] mt-2">
                  Track Order
                </Button>
              </form>

              <div className="mt-6 pt-4 border-t border-[#DDD4C4]/60">
                <p className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80]">
                  Need help? Contact support at{' '}
                  <a href="mailto:support@retailpuzzle.pk" className="text-[#C8963A] underline">
                    support@retailpuzzle.pk
                  </a>
                </p>
              </div>
            </div>
          ) : (
            /* Order Tracking Content */
            <div className="space-y-6">
              {/* Order Status Header */}
              <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-[#DDD4C4]">
                  <div>
                    <span className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase text-[#9C8E80] mr-2">
                      ORDER
                    </span>
                    <span className="font-[family-name:var(--font-heading)] font-bold text-[20px] text-[#C8963A]">
                      {order.orderNumber}
                    </span>
                    <p className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80] mt-0.5">
                      Placed on {formatDate(order.placedAt)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-[#EFE9DE] text-[#6B5E4E] font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-wider">
                      {order.paymentMethod.toUpperCase()} ({order.paymentStatus})
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-widest text-[#9C8E80]">
                      DELIVERY STATUS
                    </p>
                    <h2 className="font-[family-name:var(--font-display)] font-semibold text-[26px] text-[#1A1510] capitalize mt-0.5">
                      {order.status === 'dispatched' ? 'Out for Delivery' : order.status}
                    </h2>
                  </div>

                  <div className="bg-[#F8F4EE] border border-[#DDD4C4] rounded-lg px-4 py-2.5">
                    <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
                      {order.status === 'delivered' ? 'Delivered On:' : 'Estimated Delivery:'}
                    </p>
                    <p className="font-[family-name:var(--font-heading)] font-bold text-[15px] text-[#1A1510]">
                      {order.status === 'delivered'
                        ? formatDate(order.deliveredAt)
                        : order.estimatedDelivery}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Timeline */}
              <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 shadow-sm">
                <h3 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-6">
                  Tracking Timeline
                </h3>

                <div className="relative pl-2">
                  {STAGES.map((stage, idx) => {
                    const StageIcon = stage.icon
                    const isCompleted = idx < currentIdx
                    const isActive = idx === currentIdx
                    const isPending = idx > currentIdx
                    const isLast = idx === STAGES.length - 1

                    // Get event timestamp if available
                    let timestamp: string | undefined
                    if (stage.key === 'pending') timestamp = order.placedAt
                    if (stage.key === 'confirmed') timestamp = order.confirmedAt
                    if (stage.key === 'processing') timestamp = order.processingAt
                    if (stage.key === 'dispatched') timestamp = order.dispatchedAt
                    if (stage.key === 'delivered') timestamp = order.deliveredAt

                    return (
                      <div key={stage.key} className="flex gap-4 pb-8 relative last:pb-0">
                        {/* Connecting Line */}
                        {!isLast && (
                          <div
                            className={`absolute left-[19px] top-[40px] bottom-0 w-[2px] ${
                              isCompleted
                                ? 'bg-[#C8963A]'
                                : 'border-l-2 border-dashed border-[#DDD4C4]'
                            }`}
                          />
                        )}

                        {/* Icon Node */}
                        <div className="relative z-10 shrink-0">
                          {isCompleted && (
                            <div className="w-[40px] h-[40px] rounded-full bg-[#C8963A] text-white flex items-center justify-center shadow-sm">
                              <StageIcon size={18} />
                            </div>
                          )}

                          {isActive && (
                            <div className="relative">
                              <div className="w-[40px] h-[40px] rounded-full bg-[#0D0B08] text-white flex items-center justify-center shadow-md">
                                <StageIcon size={18} />
                              </div>
                              <span className="absolute -inset-1 rounded-full border-2 border-[#C8963A] animate-ping opacity-75 pointer-events-none" />
                            </div>
                          )}

                          {isPending && (
                            <div className="w-[40px] h-[40px] rounded-full bg-[#FDFAF6] border-2 border-[#DDD4C4] text-[#9C8E80] flex items-center justify-center">
                              <StageIcon size={18} />
                            </div>
                          )}
                        </div>

                        {/* Stage Details */}
                        <div className="pt-1 min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <h4
                              className={`font-[family-name:var(--font-heading)] font-semibold text-[14px] ${
                                isActive
                                  ? 'text-[#C8963A]'
                                  : isCompleted
                                  ? 'text-[#1A1510]'
                                  : 'text-[#9C8E80]'
                              }`}
                            >
                              {stage.label}
                            </h4>
                            {isActive && (
                              <span className="font-[family-name:var(--font-heading)] font-bold text-[10px] uppercase text-[#C8963A] bg-[#FDF5E6] px-2 py-0.5 rounded border border-[#C8963A]/30">
                                In Progress
                              </span>
                            )}
                          </div>

                          {timestamp ? (
                            <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80] mt-0.5">
                              {formatDate(timestamp)}
                            </p>
                          ) : (
                            <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]/70 mt-0.5">
                              Pending
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Carrier Tracking Banner */}
              {order.trackingNumber && (
                <div className="bg-[#EFE9DE] border border-[#DDD4C4] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#C8963A]/20 flex items-center justify-center text-[#C8963A] shrink-0">
                      <Truck size={20} />
                    </div>
                    <div>
                      <p className="font-[family-name:var(--font-heading)] font-semibold text-[13px] text-[#1A1510]">
                        Tracking Number:{' '}
                        <span className="text-[#C8963A] font-bold">{order.trackingNumber}</span>
                      </p>
                      <p className="font-[family-name:var(--font-body)] text-[13px] text-[#6B5E4E]">
                        Carrier: {order.carrier || 'TCS Express'}
                      </p>
                    </div>
                  </div>

                  {order.carrier && CARRIER_URLS[order.carrier] && (
                    <a
                      href={CARRIER_URLS[order.carrier]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-[family-name:var(--font-heading)] font-bold text-[12px] uppercase text-[#C8963A] hover:underline"
                    >
                      Track on {order.carrier} website <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              )}

              {/* Order Items Card */}
              <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 shadow-sm">
                <h3 className="font-[family-name:var(--font-display)] font-medium text-[22px] text-[#1A1510] mb-4">
                  Items in This Order
                </h3>

                <div className="divide-y divide-[#DDD4C4]/60 mb-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="py-3 flex items-center gap-4 first:pt-0 last:pb-0">
                      <div className="w-12 h-12 rounded bg-[#EFE9DE] flex items-center justify-center shrink-0 font-[family-name:var(--font-display)] font-semibold text-[18px] text-[#9C8E80]">
                        {item.brand.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-[family-name:var(--font-body)] font-medium text-[14px] text-[#1A1510] truncate">
                          {item.title}
                        </p>
                        <p className="font-[family-name:var(--font-body)] text-[12px] text-[#9C8E80]">
                          {item.variant ? `${item.variant} · ` : ''}Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#DDD4C4] space-y-1.5 text-[13px] font-[family-name:var(--font-body)]">
                  <div className="flex justify-between text-[#6B5E4E]">
                    <span>Subtotal</span>
                    <span>{formatPrice(order.subtotal)}</span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex justify-between text-[#2D7A4F]">
                      <span>Discount</span>
                      <span>-{formatPrice(order.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6B5E4E]">
                    <span>Delivery Fee</span>
                    <span>{order.deliveryFee === 0 ? 'FREE' : formatPrice(order.deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between font-[family-name:var(--font-heading)] font-bold text-[16px] text-[#1A1510] pt-2 border-t border-[#DDD4C4]/60">
                    <span>Total</span>
                    <span className="text-[#C8963A]">{formatPrice(order.total)}</span>
                  </div>
                </div>
              </div>

              {/* Contact Seller Card */}
              <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6 shadow-sm">
                <h3 className="font-[family-name:var(--font-display)] font-medium text-[20px] text-[#1A1510] mb-2">
                  Need Help With This Order?
                </h3>
                <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] mb-4">
                  Our seller customer support team is available 24/7 to assist with delivery updates or item queries.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`https://wa.me/923001234567?text=${encodeURIComponent(
                      `Hi, I have a question regarding order ${order.orderNumber}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-[4px] bg-[#25D366] text-white font-[family-name:var(--font-heading)] font-bold text-[12px] uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors"
                  >
                    <MessageCircle size={16} /> Contact Seller on WhatsApp
                  </a>
                  <Link href={`/contact?order=${order.orderNumber}`} className="flex-1">
                    <Button variant="outline" className="w-full h-[44px]">
                      Raise Support Ticket
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Return Request (Only if delivered) */}
              {order.status === 'delivered' && (
                <div className="bg-[#FDEAEA] border border-[#C43B3B]/20 rounded-xl p-6">
                  <h3 className="font-[family-name:var(--font-display)] font-medium text-[18px] text-[#C43B3B] mb-1">
                    Delivered but something&apos;s wrong?
                  </h3>
                  <p className="font-[family-name:var(--font-body)] text-[14px] text-[#6B5E4E] mb-4">
                    You have 7 days from the date of delivery to request a return or exchange.
                  </p>
                  <Link href={`/account/returns/new?order=${order.orderNumber}`}>
                    <Button variant="danger" className="h-[40px] px-6">
                      <RotateCcw size={14} className="mr-2" /> REQUEST RETURN
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <MobileNav />
    </>
  )
}
