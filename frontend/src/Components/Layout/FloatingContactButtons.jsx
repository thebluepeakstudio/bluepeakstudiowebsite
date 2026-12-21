import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Mail, Phone, Plus } from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { INSTAGRAM_URL, LINKEDIN_URL, MAILTO_URL, TEL_URL, WHATSAPP_URL } from "../../config/contact";

const LINKS = [
  { id: "instagram", label: "Instagram", href: INSTAGRAM_URL, external: true, bg: "bg-[linear-gradient(45deg,#F58529_0%,#DD2A7B_55%,#8134AF_100%)]", icon: <FaInstagram size={20} aria-hidden /> },
  { id: "linkedin", label: "LinkedIn", href: LINKEDIN_URL, external: true, bg: "bg-[#0A66C2]", icon: <FaLinkedinIn size={18} aria-hidden /> },
  { id: "email", label: "Email", href: MAILTO_URL, bg: "bg-[#1D2B8C]", icon: <Mail size={19} strokeWidth={2.25} aria-hidden /> },
  { id: "call", label: "Call us", href: TEL_URL, bg: "bg-blue-600", mobileOnly: true, icon: <Phone size={19} strokeWidth={2.25} aria-hidden /> },
  { id: "whatsapp", label: "WhatsApp", href: WHATSAPP_URL, external: true, bg: "bg-[#25D366]", icon: <FaWhatsapp size={22} aria-hidden /> },
];

const EASE = "ease-[cubic-bezier(0.23,1,0.32,1)]";

export default function FloatingContactButtons() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return createPortal(
    <div
      ref={rootRef}
      className="pointer-events-none fixed z-[60] flex flex-col items-end gap-3 font-body"
      style={{
        bottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
        right: "max(0.75rem, env(safe-area-inset-right, 0px))",
      }}
    >
      <ul id={menuId} inert={!open} aria-label="Contact and social links" className="flex flex-col items-end gap-2.5">
        {LINKS.map((link, i) => (
          <li key={link.id} className={link.mobileOnly ? "lg:hidden" : undefined}>
            <a
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => setOpen(false)}
              aria-label={link.label}
              className={`group flex origin-right items-center gap-2.5 transition-[opacity,transform] duration-200 ${EASE} motion-reduce:transition-none focus:outline-none ${
                open ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-3 scale-90 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${(LINKS.length - 1 - i) * 35}ms` : "0ms" }}
            >
              <span className="rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-[#141726] shadow-[0_6px_18px_-6px_rgba(20,23,38,0.35)] ring-1 ring-black/5">
                {link.label}
              </span>
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full text-white shadow-[0_8px_20px_-8px_rgba(20,23,38,0.5)] ring-1 ring-white/25 transition-[filter,transform] duration-150 group-hover:brightness-110 group-focus-visible:ring-2 group-focus-visible:ring-[#1DB6F2] group-focus-visible:ring-offset-2 group-active:scale-95 ${link.bg}`}
              >
                {link.icon}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close contact menu" : "Contact us or find us on social media"}
        onClick={() => setOpen((v) => !v)}
        className={`pointer-events-auto relative flex h-12 w-12 items-center justify-center rounded-full bg-[#1D2B8C] text-white shadow-[0_14px_32px_-10px_rgba(29,43,140,0.7)] ring-1 ring-white/10 transition-transform duration-150 ${EASE} hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB6F2] focus-visible:ring-offset-2 active:scale-95 sm:h-14 sm:w-14`}
      >
        <Plus
          size={26}
          strokeWidth={2.5}
          aria-hidden
          className={`transition-transform duration-300 ${EASE} motion-reduce:transition-none ${open ? "rotate-[135deg]" : "rotate-0"}`}
        />
      </button>
    </div>,
    document.body
  );
}
