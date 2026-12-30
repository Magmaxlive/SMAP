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

export const MapSection={
    location:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3190.468656471808!2d174.7265678!3d-36.903057600000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0d468b5e40636d%3A0x8f026cbfc00c3ac0!2s1%2F153%20Stoddard%20Road%2C%20Wesley%2C%20Auckland%201041%2C%20New%20Zealand!5e0!3m2!1sen!2snz!4v1798627009253!5m2!1sen!2snz",
    title : 'SMAP on Google Maps: 1/153 Stoddard Road, Wesley, Auckland',

    details : [
        {
            title : 'address',
            content : '1/153 Stoddard Road,Wesley, Auckland 1041'
        },
        {
            title : 'hours',
            content : 'fri- sat : 9 AM - 5.30 PM'
        }
    ]
    
}