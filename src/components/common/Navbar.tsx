'use client'
import { useCallback, useState } from "react"
import Link from "next/link"
import { Menu,X,Search,User } from "lucide-react"
import { cartLinks, PageLinks } from "@/data/HeaderLinks"
import Image from "next/image"
import CartButton from "@/components/shop/CartButton"
import SearchModal from "@/components/shop/SearchModal"

// Icon buttons: always round, only the colour changes on hover
const iconButton = "p-2 rounded-full cursor-pointer transition-colors hover:bg-ink hover:text-paper"

const Navbar = () => {
    const [drawerOpen,setDrawerOpen] = useState(false)
    const [searchOpen,setSearchOpen] = useState(false)
    const closeSearch = useCallback(() => setSearchOpen(false), [])
    const toggleNavbar = () => {
        setDrawerOpen((prev)=>!prev)
    }

    
  return (
    <div className='sticky backdrop-blur-lg z-50 top-0 bg-paper px-8 py-3 tablet:py-8 border-b border-line'>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="hidden tablet:flex gap-4">
                {PageLinks.map((i)=>(
                    <Link key={i.label} href={i.link} className="capitalize hover:underline underline-offset-8 font-medium" >{i.label}</Link>
                ))}
            </div>

            <div className="relative tablet:absolute tablet:left-1/2 tablet:-translate-x-1/2 w-24 h-12 md:h-14">
                <Image
                    src="/images/smap_logo.png"
                    alt="SMAP logo"
                    fill
                    sizes="96px"
                    className="object-contain"
                    preload
                />
            </div>

             {/* No gap: the icons' p-2 hover padding already spaces them */}
             <div className="flex items-center">
                
                <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search products" className={iconButton}>
                    <Search size={18} />
                </button>

                <a href={process.env.SHOPIFY_ACCOUNT_LINK} target="_blank" aria-label="Account" className={iconButton}>
                    <User size={18} />
                </a>

                <CartButton className="mx-2" />
                <div className="flex items-center tablet:hidden">
                    <button type="button" onClick={toggleNavbar} aria-label={drawerOpen ? "Close menu" : "Open menu"} className={iconButton}>
                        {drawerOpen ? <X size={18} />
                            : <Menu size={18} />
                        }
                    </button>
                </div>
            </div>

        </div>

        {drawerOpen && 
                <div className="absolute right-0 z-20 w-full tablet:hidden flex flex-col gap-2 p-8 bg-paper">
                    <ul className="flex flex-col gap-2">
                        {PageLinks.map((i,index)=>(
                            <li key={index}>
                                <Link href={i.link} className="font-semibold text-lg capitalize hover:underline underline-offset-6">{i.label}</Link>
                            </li>
                        ))}
                    </ul>

                    <ul className="flex flex-col gap-2 sm:hidden">
                        {cartLinks.map((i,index)=>(
                            <li key={index}>
                                <Link href={i.link} className="font-semibold text-lg capitalize hover:underline underline-offset-6">{i.label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            }

        <SearchModal open={searchOpen} onClose={closeSearch} />
    </div>
  )
}

export default Navbar
