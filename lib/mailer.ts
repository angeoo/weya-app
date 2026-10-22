import "server-only"
import { Resend } from "resend"
import { RESEND_API_KEY, fromAddress } from "@/lib/config"

// Created lazily: the Resend constructor throws when the key is missing
let resendClient: Resend | null = null
function getResend() {
  resendClient ??= new Resend(RESEND_API_KEY)
  return resendClient
}

/**
 * Sends an email and never throws. Resend reports API errors in the response instead of throwing,
 * so both paths are checked. Logs carry the message id only, not recipients or content.
 */
export async function sendEmail(params: { to: string[]; subject: string; html: string; replyTo?: string; tag: string }) {
  try {
    const { data, error } = await getResend().emails.send({
      from: fromAddress(),
      to: params.to,
      subject: params.subject,
      html: params.html,
      replyTo: params.replyTo,
    })
    if (error) {
      console.error(`[email] ${params.tag} rejected by Resend`, { name: error.name, message: error.message })
      return false
    }
    console.log(`[email] ${params.tag} sent`, { id: data?.id })
    return true
  } catch (err) {
    console.error(`[email] ${params.tag} failed`, err instanceof Error ? err.message : err)
    return false
  }
}
