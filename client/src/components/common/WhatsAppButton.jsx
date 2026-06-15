import { FaWhatsapp } from 'react-icons/fa'

const WhatsAppButton = () => (
  <a
    href="https://wa.me/918888888888?text=Hello%2C%20I%20am%20interested%20in%20Jadhav%20Builders%20properties."
    target="_blank"
    rel="noopener noreferrer"
    className="whatsapp-float"
    aria-label="Chat on WhatsApp"
  >
    <FaWhatsapp size={30} color="white" />
  </a>
)

export default WhatsAppButton
