// «import * as z», no «import { z }»: con la segunda forma el bundle arrastra
// los mensajes de error de Zod en todos los idiomas (91 KB comprimidos en vez
// de 33), y aquí no usamos ninguno porque todos los mensajes son propios.
import * as z from "zod";
import { contactPage, serviceOptions, type ServiceOptionValue } from "@/content/contacto";

// Un solo esquema para el navegador y el servidor. El navegador lo usa para
// mostrar los errores al instante; el servidor lo vuelve a aplicar porque
// cualquiera puede enviar el formulario sin pasar por el navegador.

const { errors } = contactPage;

// z.enum exige una lista con al menos un elemento, y TypeScript no puede
// deducir eso de un .map(). El «as» solo le confirma lo que ya sabemos.
const serviceValues = serviceOptions.map((option) => option.value) as [
  ServiceOptionValue,
  ...ServiceOptionValue[],
];

// Nombre del campo trampa. Va oculto para las personas; los bots que llenan
// todos los campos lo completan y se delatan. Un nombre que suena real
// («website») atrae más a los bots que uno obvio.
export const HONEYPOT_FIELD = "website";

export const contactSchema = z.object({
  name: z.string().trim().min(2, errors.name).max(100, errors.tooLong),
  // Dos pasos para tener dos mensajes distintos: primero «está vacío», y solo
  // si hay algo escrito, «no parece válido».
  email: z
    .string()
    .trim()
    .min(1, errors.emailEmpty)
    .max(254, errors.tooLong)
    .pipe(z.email(errors.emailInvalid)),
  phone: z.string().trim().max(40, errors.tooLong),
  company: z.string().trim().max(120, errors.tooLong),
  // Vacío es válido: el campo es opcional.
  service: z.union([z.enum(serviceValues), z.literal("")], { error: errors.invalidOption }),
  message: z.string().trim().min(20, errors.messageShort).max(5000, errors.tooLong),
  // Una casilla marcada llega como "on"; sin marcar, no llega.
  consent: z.literal("on", errors.consent),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type ContactFieldErrors = Partial<Record<ContactField, string[]>>;

// Lo que escribió el visitante, tal cual, para volver a llenar el formulario
// si el servidor lo rechaza. Así nadie pierde un mensaje largo por un error.
export type ContactFormValues = Record<Exclude<ContactField, "consent">, string> & {
  consent: boolean;
};

export type ContactFormState =
  | { status: "idle" }
  | { status: "invalid"; fieldErrors: ContactFieldErrors; values: ContactFormValues }
  | { status: "error"; values: ContactFormValues }
  | { status: "success" };

// FormData.get devuelve string, File o null. Todo lo que no sea texto se
// trata como vacío, para que el esquema muestre nuestros mensajes y no un
// error genérico de tipo.
function readText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function readContactForm(formData: FormData): ContactFormValues {
  return {
    name: readText(formData, "name"),
    email: readText(formData, "email"),
    phone: readText(formData, "phone"),
    company: readText(formData, "company"),
    service: readText(formData, "service"),
    message: readText(formData, "message"),
    consent: formData.get("consent") === "on",
  };
}

export function validateContact(values: ContactFormValues) {
  return contactSchema.safeParse({
    ...values,
    consent: values.consent ? "on" : undefined,
  });
}

export function getFieldErrors(error: z.ZodError<ContactInput>): ContactFieldErrors {
  return z.flattenError(error).fieldErrors;
}
