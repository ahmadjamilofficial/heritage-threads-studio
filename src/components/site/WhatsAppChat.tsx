import { useState, useRef, useEffect } from "react";
import { X, Send } from "lucide-react";

const WHATSAPP_NUMBER = "923223213800";
const DISPLAY_NUMBER = "+92 322 3213800";
const BUSINESS_NAME = "Janjua Tailors";

type ChatMsg = { from: "them" | "me"; text: string; time: string };

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function WhatsAppIcon({ size = 28 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <path
        fill="#fff"
        d="M16.001 4C9.373 4 4 9.373 4 16c0 2.115.553 4.178 1.604 5.997L4 28l6.164-1.583A11.94 11.94 0 0 0 16 28c6.627 0 12-5.373 12-12S22.628 4 16.001 4Zm0 21.818a9.8 9.8 0 0 1-4.988-1.363l-.358-.213-3.658.94.977-3.564-.234-.367A9.79 9.79 0 0 1 6.182 16c0-5.412 4.406-9.818 9.819-9.818 5.412 0 9.818 4.406 9.818 9.818 0 5.413-4.406 9.818-9.818 9.818Zm5.383-7.352c-.294-.147-1.74-.858-2.01-.956-.27-.098-.466-.147-.663.147-.196.294-.76.956-.931 1.152-.171.196-.343.221-.637.074-.294-.147-1.242-.458-2.366-1.46-.874-.78-1.464-1.744-1.635-2.038-.171-.294-.018-.453.129-.6.132-.131.294-.343.44-.514.147-.171.196-.294.294-.49.098-.196.049-.367-.025-.514-.074-.147-.663-1.6-.908-2.19-.239-.575-.482-.497-.663-.506l-.564-.01c-.196 0-.514.074-.784.367-.27.294-1.029 1.005-1.029 2.451 0 1.446 1.053 2.843 1.2 3.039.147.196 2.073 3.166 5.024 4.44.703.303 1.25.484 1.677.62.704.224 1.345.192 1.852.117.565-.084 1.74-.71 1.986-1.395.245-.686.245-1.274.171-1.395-.074-.122-.27-.196-.564-.343Z"
      />
    </svg>
  );
}

export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      from: "them",
      text: `Assalam-o-Alaikum! 👋 Welcome to ${BUSINESS_NAME}. How can we help you today?`,
      time: nowTime(),
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendToWhatsApp = (text: string) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "me", text, time: nowTime() }]);
    setInput("");
    sendToWhatsApp(text);
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          from: "them",
          text: "Opening WhatsApp to continue the chat with our team…",
          time: nowTime(),
        },
      ]);
    }, 400);
  };

  return (
    <>
      {open && (
        <div
          className="fixed bottom-24 left-5 z-[100] w-[92vw] max-w-[360px] overflow-hidden rounded-2xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.25)] animate-in fade-in slide-in-from-bottom-4 duration-200"
          role="dialog"
          aria-label="WhatsApp chat"
        >
          {/* Header */}
          <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]">
              <WhatsAppIcon size={22} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[15px] font-semibold leading-tight">{BUSINESS_NAME}</div>
              <div className="text-[11px] text-white/80">Typically replies in minutes</div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1 hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="h-[320px] overflow-y-auto px-3 py-4"
            style={{
              backgroundColor: "#ECE5DD",
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath fill='%23d9d0c4' fill-opacity='0.35' d='M20 20l-4-4h8zM4 4l4 4H0zm32 0l-4 4h8zM4 36l4-4H0zm32 0l-4-4h8z'/%3E%3C/svg%3E\")",
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`mb-2 flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-[13.5px] leading-snug shadow-sm ${
                    m.from === "me"
                      ? "bg-[#DCF8C6] text-[#111] rounded-tr-none"
                      : "bg-white text-[#111] rounded-tl-none"
                  }`}
                >
                  <div className="whitespace-pre-wrap break-words">{m.text}</div>
                  <div className="mt-0.5 text-right text-[10px] text-black/50">{m.time}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-black/5 bg-[#F0F0F0] px-3 py-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message"
              aria-label="Message"
              className="flex-1 rounded-full border border-transparent bg-white px-4 py-2 text-[13.5px] outline-none focus:border-[#25D366]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-105 disabled:opacity-50"
              disabled={!input.trim()}
            >
              <Send size={18} />
            </button>
          </form>
          <div className="bg-[#F0F0F0] px-4 pb-2 text-center text-[10px] text-black/50">
            Chats continue on WhatsApp · {DISPLAY_NUMBER}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        className="fixed bottom-5 left-5 z-[100] flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#25D366] shadow-[0_4px_14px_rgba(0,0,0,0.3)] transition-transform duration-200 hover:scale-110"
      >
        {open ? <X size={28} color="#fff" /> : <WhatsAppIcon size={44} />}
      </button>
    </>
  );
}
