import { Mail, Phone, MessageCircle } from "lucide-react"

export default function ContactFloating() {
  return (
    <div className="fixed right-6 bottom-6 flex flex-col gap-4">
      <button
        className="bg-primary text-primary-foreground rounded-full p-4 shadow-lg hover:shadow-xl hover:scale-110 transition-all"
        aria-label="Email us"
      >
        <Mail className="h-6 w-6" />
      </button>
      <button
        className="bg-primary text-primary-foreground rounded-full p-4 shadow-lg hover:shadow-xl hover:scale-110 transition-all"
        aria-label="Call us"
      >
        <Phone className="h-6 w-6" />
      </button>
      <button
        className="bg-primary text-primary-foreground rounded-full p-4 shadow-lg hover:shadow-xl hover:scale-110 transition-all"
        aria-label="Chat with us"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  )
}
