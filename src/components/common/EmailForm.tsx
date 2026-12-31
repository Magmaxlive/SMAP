'use client'
import { useForm } from "@tanstack/react-form"
import { emailSchema } from "@/schemas/emailSchema";
import { useState } from "react";

const EmailForm = () => {
    const [status, setStatus] = useState<'idle' | 'done' | 'error'>('idle')
    const [errorText, setErrorText] = useState('')
    // Honeypot: hidden from people, bots fill it in
    const [company, setCompany] = useState('')

    const form = useForm({
        defaultValues : {
            email : "",
        },

        validators:{
            onChange : emailSchema
        },

        onSubmit : async ({value, formApi}) => {
            setStatus('idle')
            try {
                const res = await fetch('/api/subscribe', {
                    method : 'POST',
                    headers : { 'Content-Type' : 'application/json' },
                    body : JSON.stringify({ email : value.email, company }),
                })
                const data = await res.json().catch(() => ({}))
                if (!res.ok) throw new Error(data.error ?? 'Sorry, we couldn’t sign you up just now. Please try again.')
                setStatus('done')
                formApi.reset()
            } catch (e) {
                setErrorText(e instanceof Error ? e.message : 'Sorry, we couldn’t sign you up just now. Please try again.')
                setStatus('error')
            }
        },
    });

  return (
    <form
        onSubmit={(e)=> {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
        }}
        className="relative space-y-4"
    >
        {/* Honeypot: off-screen, skipped by keyboard and screen readers */}
        <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
            <label htmlFor="newsletter-company">Company</label>
            <input id="newsletter-company" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
        </div>

        <form.Field name="email">
            {(field) => (
                <div>
                    <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                    <input
                        id="newsletter-email"
                        type="email"
                        autoComplete="email"
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e)=>field.handleChange(e.target.value)}
                        placeholder="Your email"
                        className="border-b border-ink w-full py-2 outline-none"
                    />

                    {field.state.meta.isTouched &&
                        field.state.meta.errors.length > 0 && (
                            <p className="text-red-500 text-sm mt-2">
                                {field.state.meta.errors
                                .map((error) => error?.message)
                                .join(",")}
                            </p>
                        )}
                </div>
            )}
        </form.Field>

        <form.Subscribe
            selector={(state) => [
                state.canSubmit,
                state.isSubmitting,
            ]}>
            
            {([canSubmit,isSubmitting]) => (
                <button
                    type="submit"
                    disabled={!canSubmit || isSubmitting}
                    className='bg-black text-white px-4 py-2 font-medium tracking-wide cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'>
                
                {isSubmitting ? 'Subscribing…' : 'Subscribe'}

                </button>
            )}

        </form.Subscribe>

        {status === 'done' && (
            <p role="status" className="text-sm font-medium text-ink">Thanks, you’re on the list. Unsubscribe anytime.</p>
        )}
        {status === 'error' && (
            <p role="alert" className="text-sm font-medium text-red-600">{errorText}</p>
        )}
      
    </form>
  )
}

export default EmailForm
