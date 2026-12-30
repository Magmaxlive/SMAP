import { Mail,Phone } from "lucide-react"
import WhatsAppIcon from "@/components/common/WhatsAppIcon"

export const contact = [
    {
        title : 'email',
        content : 'Projects@smap.co.nz',
        icon : Mail,
        link : 'mailto:projects@smap.co.nz'
    },
    {
        title : 'phone',
        content : '09 222 44 26',
        icon : Phone,
        link : 'tel:09 222 44 26'
    },
    {
        title : 'whatsapp',
        content : '021 201 2117',
        icon : WhatsAppIcon,
        // wa.me needs the full international number: 64 (NZ), no leading 0, no spaces
        link : 'https://wa.me/64212012117'
    }
]