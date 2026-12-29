import BackButton from "@/components/common/BackButton"
import DarkButton from "@/components/common/DarkButton"
import TornBoard from "@/components/common/TornBoard"

const notFound = () => {
  return (
    <div className='py-20 px-8 min-h-[70dvh] flex flex-col justify-center items-center'>
        <div className="max-w-7xl mx-auto flex flex-col justify-center items-center gap-8 text-center">

            <TornBoard className="w-full max-w-sm" />

            <div className="flex flex-col gap-3 justify-center items-center">
                <h3 className="uppercase text-xs text-muted tracking-wider font-semibold">Error 404 · Page not found</h3>
                <h1 className="font-display font-black text-[clamp(8rem,20vw,13rem)] leading-none tracking-tighter">404<span className="text-kraft">.</span></h1>
                <p className="font-medium text-muted text-lg max-w-sm">This page came apart at the flute. Let&apos;s get you back to something sturdier.</p>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-3">
                <BackButton className="flex gap-2 justify-center items-center h-fit w-fit bg-paper border border-ink rounded-full hover:bg-ink p-3 px-4 text-sm font-medium text-ink hover:text-paper cursor-pointer" />
                <DarkButton label="go home" link="/" />
            </div>
        </div>
    </div>
  )
}

export default notFound
