'use client'

import React, { useState, useEffect } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'

const templates = [
  { id: 'welcome-buyer', name: 'Buyer Welcome' },
  { id: 'order-confirmed', name: 'Order Confirmed' },
  { id: 'dispatched', name: 'Order Dispatched' },
  { id: 'delivered', name: 'Order Delivered' },
  { id: 'welcome-seller', name: 'Seller Welcome' },
  { id: 'new-order', name: 'New Order (Seller)' },
  { id: 'payout-complete', name: 'Payout Complete' },
]

export default function PreviewEmailsPage() {
  const [activeTemplate, setActiveTemplate] = useState<string>(templates[0].id)
  const [html, setHtml] = useState<string>('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (process.env.NODE_ENV === 'production') {
      notFound()
    }
  }, [])

  const getMockData = (id: string) => {
    const baseData = { buyerEmail: 'test@example.com', sellerEmail: 'seller@example.com' }
    
    switch (id) {
      case 'welcome-buyer':
        return { ...baseData, buyerName: 'Ali Khan', shopUrl: 'http://localhost:3000' }
      case 'order-confirmed':
        return {
          ...baseData,
          buyerName: 'Ali Khan',
          orderNumber: 'RP-98765432',
          items: [
            { title: 'Nike Air Max', brand: 'Nike', quantity: 1, price: 15000, variant: 'Size 42' },
            { title: 'Adidas Cap', brand: 'Adidas', quantity: 2, price: 2500 }
          ],
          subtotal: 20000,
          deliveryFee: 150,
          discount: 1000,
          total: 19150,
          shippingAddress: 'House 123, Street 4, Phase 5',
          shippingCity: 'Islamabad',
          estimatedDelivery: 'Tuesday, Oct 24, 2026',
          paymentMethod: 'Cash on Delivery',
          trackingUrl: 'http://localhost:3000'
        }
      case 'dispatched':
        return {
          ...baseData,
          buyerName: 'Ali Khan',
          orderNumber: 'RP-98765432',
          carrier: 'Leopards Courier',
          trackingNumber: 'LEO-4859302',
          trackingUrl: 'http://localhost:3000',
          estimatedDelivery: 'Tuesday, Oct 24, 2026',
          items: [{ title: 'Nike Air Max', quantity: 1 }, { title: 'Adidas Cap', quantity: 2 }]
        }
      case 'delivered':
        return {
          ...baseData,
          buyerName: 'Ali Khan',
          orderNumber: 'RP-98765432',
          items: [
            { title: 'Nike Air Max', productSlug: 'nike-air-max' },
            { title: 'Adidas Cap', productSlug: 'adidas-cap' }
          ],
          reviewUrl: 'http://localhost:3000',
          returnUrl: 'http://localhost:3000'
        }
      case 'welcome-seller':
        return {
          ...baseData,
          sellerName: 'Ahmed',
          storeName: 'Ahmed Electronics',
          dashboardUrl: 'http://localhost:3000',
          addProductUrl: 'http://localhost:3000'
        }
      case 'new-order':
        return {
          ...baseData,
          sellerStoreName: 'Ahmed Electronics',
          orderNumber: 'RP-98765432',
          items: [
            { title: 'Samsung Galaxy S24', quantity: 1, price: 250000, variant: 'Black, 256GB' }
          ],
          total: 250000,
          buyerCity: 'Lahore',
          paymentMethod: 'Credit Card',
          dashboardUrl: 'http://localhost:3000'
        }
      case 'payout-complete':
        return {
          ...baseData,
          sellerName: 'Ahmed',
          storeName: 'Ahmed Electronics',
          amount: 237500, // 250k - 5% commission
          method: 'Bank Transfer (Meezan Bank)',
          accountNumber: '**** **** 8923',
          reference: 'TRX-9485739',
          nextPayoutDate: 'Nov 1, 2026',
          dashboardUrl: 'http://localhost:3000'
        }
      default:
        return {}
    }
  }

  useEffect(() => {
    const fetchTemplate = async () => {
      setLoading(true)
      try {
        const res = await fetch('/api/email/preview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            templateId: activeTemplate,
            data: getMockData(activeTemplate)
          })
        })
        const htmlText = await res.text()
        setHtml(htmlText)
      } catch (err) {
        console.error(err)
        setHtml('<p>Error loading template</p>')
      } finally {
        setLoading(false)
      }
    }

    if (activeTemplate) {
      fetchTemplate()
    }
  }, [activeTemplate])

  return (
    <div className="min-h-screen bg-[#F8F4EE] flex flex-col md:flex-row">
      <div className="w-full md:w-64 bg-[#FDFAF6] border-r border-[#DDD4C4] flex flex-col">
        <div className="p-4 border-b border-[#DDD4C4]">
          <Link href="/" className="font-[family-name:var(--font-display)] font-semibold text-xl">
            <span className="text-[#1A1510]">Retail</span>
            <span className="text-[#C8963A]">Puzzle</span>
          </Link>
          <p className="text-xs text-[#6B5E4E] mt-1 font-bold tracking-widest uppercase">Email Preview</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {templates.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTemplate(t.id)}
              className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                activeTemplate === t.id 
                  ? 'bg-[#C8963A] text-white font-semibold' 
                  : 'text-[#1A1510] hover:bg-[#F8F4EE]'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col p-4 md:p-8 overflow-hidden h-screen">
        <div className="bg-white border border-[#DDD4C4] rounded-lg shadow-sm flex-1 flex flex-col overflow-hidden">
          <div className="bg-[#FDFAF6] border-b border-[#DDD4C4] p-3 flex justify-between items-center">
            <span className="font-mono text-sm text-[#6B5E4E]">{activeTemplate}.tsx</span>
            {loading && <span className="text-sm text-[#C8963A]">Rendering...</span>}
          </div>
          <div className="flex-1 bg-gray-100 overflow-hidden flex justify-center">
            {html ? (
              <iframe
                srcDoc={html}
                className="w-full h-full max-w-[800px] bg-white border-x border-[#DDD4C4]"
                title="Email Preview"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-[#6B5E4E]">
                Select a template
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
