import z from "zod";

export const topics = [
    "My order",
    "Assembly help",
    "Custom print",
    "Bulk order",
    "Something else"
]

export const ContactSchema = z.object({
    topic : z.enum(topics, {
        error : 'Please select a topic'
    }),

    name : z.string().min(3,'Name is required'),

    email : z.email({error : 'Please enter a valid email address'}),

    message : z.string().min(10,'Message must contain at least 10 characters')
            .max(2000,'Message cannot exceed 2000 characters')
})

export type ContactFormValues = z.infer<typeof ContactSchema>