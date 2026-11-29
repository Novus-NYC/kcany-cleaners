"use client"

import { useState, type FormEvent } from "react"
import { contact } from "@/data/site"

type Errors = Partial<Record<"name" | "phone" | "message", string>>

const topics = ["회원 가입 · 협회비", "보험 공동가입", "세미나 · 행사", "규정 · 자료 문의", "협력업체", "기타"]

/** No backend: validates, then opens the visitor's mail app with a prepared message. */
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get("name") ?? "").trim()
    const phone = String(f.get("phone") ?? "").trim()
    const business = String(f.get("business") ?? "").trim()
    const topic = String(f.get("topic") ?? "")
    const message = String(f.get("message") ?? "").trim()
    const next: Errors = {}
    if (!name) next.name = "성함을 입력해 주세요."
    if (!phone || phone.replace(/\D/g, "").length < 10) next.phone = "답변받으실 전화번호를 10자리 이상 입력해 주세요."
    if (message.length < 5) next.message = "문의 내용을 조금 더 자세히 적어 주세요."
    setErrors(next)
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0]
      document.getElementById(`cf-${first}`)?.focus()
      return
    }
    const body = [`성함: ${name}`, `연락처: ${phone}`, business ? `업소명: ${business}` : null, `문의 분야: ${topic}`, "", message].filter((l) => l !== null).join("\n")
    window.location.href = `${contact.emailHref}?subject=${encodeURIComponent(`[홈페이지 문의] ${topic} - ${name}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = "mt-1.5 w-full border border-ink/40 bg-white px-4 py-3 text-[1rem] focus:border-ink"
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`cf-${k}-err`} className="mt-1.5 text-[0.9rem] text-coral-deep">
        {errors[k]}
      </p>
    ) : null

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
      <div>
        <label htmlFor="cf-name" className="font-semibold">
          성함 <span className="text-coral-deep">*</span>
        </label>
        <input id="cf-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} className={field} />
        {err("name")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className="font-semibold">
            전화번호 <span className="text-coral-deep">*</span>
          </label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "cf-phone-err" : undefined} className={field} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="cf-business" className="font-semibold">
            업소명 <span className="text-[0.85rem] font-normal text-muted">(선택)</span>
          </label>
          <input id="cf-business" name="business" autoComplete="organization" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-topic" className="font-semibold">
          문의 분야
        </label>
        <select id="cf-topic" name="topic" className={field} defaultValue={topics[0]}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="cf-message" className="font-semibold">
          문의 내용 <span className="text-coral-deep">*</span>
        </label>
        <textarea id="cf-message" name="message" rows={5} required aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-message-err" : undefined} className={field} />
        {err("message")}
      </div>
      <p className="text-[0.85rem] text-muted">
        <span className="text-coral-deep">*</span> 표시는 필수 항목입니다.
      </p>
      <button type="submit" className="btn btn-primary w-full sm:w-auto">
        이메일 앱에서 보내기 <span className="arrow" aria-hidden="true">→</span>
      </button>
      <p aria-live="polite" className="text-[0.95rem]">
        {sent && (
          <>
            이메일 앱이 열렸다면 <strong>보내기</strong>를 눌러 주세요. 앱이 열리지 않으면{" "}
            <a href={contact.emailHref} className="link-u">
              {contact.email}
            </a>{" "}
            또는 {contact.phoneDisplay}로 연락 주세요.
          </>
        )}
      </p>
    </form>
  )
}
