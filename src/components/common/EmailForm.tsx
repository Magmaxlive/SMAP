'use client'
import { useForm } from "@tanstack/react-form"
import { emailSchema } from "@/schemas/emailSchema";

const EmailForm = () => {

    const form = useForm({
        defaultValues : {
            email : "",
        },

        validators:{
            onChange : emailSchema
        },

        onSubmit : async ({value}) => {
            console.log(value);
        },
    });

  return (
    <form
        onSubmit={(e)=> {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
        }}
        className="space-y-4"
    >
        <form.Field name="email">
            {(field) => (
                <div>
                    <input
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
                    className='bg-black text-white px-4 py-2 font-medium tracking-wide cursor-pointer'>
                
                {isSubmitting ? 'Subscribing' : 'Subscribe'}

                </button>
            )}

        </form.Subscribe>
      
    </form>
  )
}

export default EmailForm
