import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919061259745?text=Hi%20Midwalk,%20I%20would%20like%20to%20enquire%20about%20booking%20an%20advertising%20van."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Midwalk on WhatsApp"
      title="Chat on WhatsApp"
      className="wa-float"
    >
      <WhatsAppIcon size={26} color="#ffffff" />
    </a>
  );
}
