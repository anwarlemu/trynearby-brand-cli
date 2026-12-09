'use client'
import { useState, type FormEvent } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { artSrc } from '@/lib/art'
import { SIGNUP } from '@/lib/pages/signup'
import { Button } from '@/react/components/ui/Button'
import { Logo } from '@/react/components/visuals/Logo'
import { cn } from '@/react/lib/cn'

// The sign-up page (the site's /signup): two halves. Left, on cream: the lockup, the title with its second line in
// orange, a white provider button, an "or" rule, email and password (the eye shows the password), the dark submit
// across, the log-in line and the terms. Right, on peach behind a hairline: a short head, three lines after orange
// dashes, a rule and the owner waving from his door. On phones the right half goes. onSubmit gets the values.
export interface SignupPageProps {
  onSubmit?: (values: { email: string; password: string }) => void
  /** The provider button was pressed. */
  onProvider?: () => void
  artBase?: string
  className?: string
}

const FIELD = 'h-control-field w-full rounded-field border-0 bg-surface-raised px-4 type-input text-fg shadow-[inset_0_0_0_2px_var(--ds-color-ink)] outline-none transition-[box-shadow,background-color] duration-150 ease-out placeholder:text-fg-faint hover:not-focus:bg-surface-hover focus:shadow-[inset_0_0_0_2px_var(--ds-color-ink),var(--ds-shadow-field-focus)]'
const TICK = 'relative pl-6 type-body text-fg before:absolute before:top-[0.8em] before:left-0 before:h-0.5 before:w-3.5 before:bg-surface-accent'

export function SignupPage({ onSubmit, onProvider, artBase, className }: SignupPageProps) {
  const s = SIGNUP
  const [show, setShow] = useState(false)
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    onSubmit?.({ email: String(f.get('email') ?? ''), password: String(f.get('password') ?? '') })
  }
  return (
    <div data-ds="signup-page" className={cn('grid min-h-screen bg-surface text-fg md:grid-cols-2', className)}>
      <main className="flex flex-col px-(--ds-layout-gutter) py-8 md:px-[11%]">
        <a href="/" aria-label="Home" className="flex"><Logo height={28} /></a>
        <div className="flex w-full max-w-100 flex-1 flex-col justify-center gap-6 py-12">
          <h1 className="flex flex-col type-display-s text-fg md:text-(length:--ds-text-heading-2)"><span>{s.title}</span><span className="text-fg-accent">{s.accent}</span></h1>
          <Button variant="secondary" size="form" className="w-full" onClick={onProvider}>{s.provider}</Button>
          <p className="flex items-center gap-4 type-ui text-fg-soft before:h-px before:flex-1 before:bg-edge after:h-px after:flex-1 after:bg-edge">or</p>
          <form onSubmit={submit} className="flex flex-col gap-5">
            <label className="flex flex-col gap-2 type-ui-strong text-fg">Email<input name="email" type="email" autoComplete="email" required className={FIELD} /></label>
            <div className="flex flex-col gap-2">
              <label htmlFor="ds-signup-password" className="type-ui-strong text-fg">Password</label>
              <div className="relative">
                <input id="ds-signup-password" name="password" type={show ? 'text' : 'password'} autoComplete="new-password" minLength={8} required className={cn(FIELD, 'pr-12')} />
                <button type="button" aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} onClick={() => setShow(!show)} className="absolute inset-y-0 right-1 flex w-10 cursor-pointer items-center justify-center text-fg-soft transition-[color] duration-150 ease-out hover:text-fg">{show ? <EyeOff aria-hidden="true" size={18} strokeWidth={2} /> : <Eye aria-hidden="true" size={18} strokeWidth={2} />}</button>
              </div>
              <p className="type-caption text-fg-soft">{s.passwordHint}</p>
            </div>
            <Button type="submit" size="form" className="mt-4 w-full">{s.submit}</Button>
          </form>
          <p className="text-center type-ui text-fg-soft">{s.login.text} <a href={s.login.href} className="text-fg underline underline-offset-4">{s.login.label}</a></p>
          <p className="text-center type-caption text-fg-soft">{s.terms.before} <a href={s.terms.terms.href} className="underline underline-offset-2">{s.terms.terms.label}</a> and <a href={s.terms.privacy.href} className="underline underline-offset-2">{s.terms.privacy.label}</a>.</p>
        </div>
        <p className="text-center type-ui text-fg-soft">{s.backed}</p>
      </main>
      <aside className="flex flex-col gap-8 border-l border-edge bg-surface-peach/50 px-[10%] py-24 max-md:hidden">
        <h2 className="type-heading-3 text-fg md:text-(length:--ds-text-heading-2)">{s.side.title}</h2>
        <ul className="flex flex-col gap-2.5">{s.side.points.map((p) => <li key={p} className={TICK}>{p}</li>)}</ul>
        <hr className="border-edge" />
        <img src={artSrc(s.side.art, artBase)} alt="" className="mx-auto mt-auto block h-auto w-full max-w-90" />
      </aside>
    </div>
  )
}

export default SignupPage
