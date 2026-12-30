'use client'
import { useForm } from "@tanstack/react-form"
import { ContactSchema, topics } from "@/schemas/contactFormSchema"
import { ArrowRight } from "lucide-react"

const ContactForm = () => {
    const form = useForm({
        defaultValues : {
            topic : "Something else",
            name : "",
            email : "",
            message : "",
        },

        validators : {
            onChange : ContactSchema
        },

        onSubmit : async ({value}) => {
            console.log(value);
        },
    })
  return (
    <form 
        onSubmit={(e)=>{
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();

        }}

        className="p-10 bg-paper-2 space-y-6"
    >
        <form.Field name="topic">
            {(field)=>(
                <div>
                    <h2 className="text-3xl font-display font-black mb-4">
                        What's it about ?
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {topics.map((topic)=>(
                            <button
                                key={topic}
                                type="button"
                                onClick={() => field.handleChange(topic)}
                                className={`rounded-full capitalize cursor-pointer text-sm font-medium border p-3 py-2 transition-colors ${
                                    field.state.value === topic
                                    ? 'bg-black text-white border-black'
                                    : 'bg-transparent text-black border-black hover:bg-black hover:text-white'
                                }`}
                                >
                                    {topic}

                            </button>
                        ))}
                    </div>

                    {field.state.meta.isTouched &&
                        field.state.meta.errors.length > 0 && (
                            <p className="text-red-500 text-sm mt-2">
                                {field.state.meta.errors[0]?.message}
                            </p>
                        )}
                </div>
            )}

        </form.Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <form.Field name="name">
                {(field)=>(
                    <div className="space-y-2">
                        <label htmlFor="name" className="uppercase text-xs text-muted font-bold tracking-wider">name</label>
                        <input
                            name={field.name}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(e)=>field.handleChange(e.target.value)}
                            placeholder="Your name"
                            className="border-b border-ink w-full py-2 outline-none"
                        />

                        {field.state.meta.isTouched &&
                            field.state.meta.errors.length > 0 && (
                                <p className="text-red-500 text-sm mt-2">
                                    {field.state.meta.errors[0]?.message}
                                </p>
                        )}
                    </div>
                )}

            </form.Field>

            <form.Field name="email">
                {(field)=>(
                    <div className="space-y-2">
                        <label htmlFor="email" className="uppercase text-xs text-muted font-bold tracking-wider">email</label>
                        <input
                            name={field.name}
                            value={field.state.value}
                            type="email"
                            onBlur={field.handleBlur}
                            onChange={(e)=>field.handleChange(e.target.value)}
                            placeholder="Your email"
                            className="border-b border-ink w-full py-2 outline-none"
                        />

                        {field.state.meta.isTouched &&
                            field.state.meta.errors.length > 0 && (
                                <p className="text-red-500 text-sm mt-2">
                                    {field.state.meta.errors[0]?.message}
                                </p>
                        )}
                    </div>
                )}

            </form.Field>
        </div>

         <form.Field name="message">
                {(field)=>(
                    <div className="space-y-2">
                        <label htmlFor="message" className="uppercase text-xs text-muted font-bold tracking-wider">message</label>
                        <textarea
                            name={field.name}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            rows={5}
                            onChange={(e)=>field.handleChange(e.target.value)}
                            placeholder="Your message"
                            className="border-b border-ink w-full py-2 outline-none"
                        />

                        {field.state.meta.isTouched &&
                            field.state.meta.errors.length > 0 && (
                                <p className="text-red-500 text-sm mt-2">
                                    {field.state.meta.errors[0]?.message}
                                </p>
                        )}
                    </div>
                )}

            </form.Field>

            <form.Subscribe
                selector={(state)=>[
                    state.canSubmit,
                    state.isSubmitting,
                ]}>

                {([canSubmit,isSubmitting]) => (
                    <button
                        type="submit"
                        disabled={!canSubmit || isSubmitting}
                        className="bg-black text-white inline-flex gap-2 items-center rounded-full px-6 py-3 font-medium tracking-wide cursor-pointer hover:bg-mint hover:text-ink"
                        >
                            {isSubmitting ? 'Sending' : 'Send message'} <ArrowRight size={20} />
                    </button>
                )}

            </form.Subscribe>
      
    </form>
  )
}

export default ContactForm
