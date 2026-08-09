import { MessageCircle } from 'lucide-react'
import { business } from '../data/business'

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi Shreeji Travels, I'd like to enquire about booking the 22-seater AC Force Traveller."
  )
  const href = `https://wa.me/${business.whatsappNumber}?text=${message}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shreeji Travels on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform duration-300 hover:scale-105 active:scale-95 sm:bottom-8 sm:right-8"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50" />
      <MessageCircle className="h-6 w-6" strokeWidth={2} fill="currentColor" />
    </a>
  )
}