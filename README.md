# Ashok Kumar Portfolio — Vite + React, NO BUN
## Run (npm only — no Bun needed)
```bash
cd ashok-portfolio-vite-npm-no-bun
npm install
npm run dev
# http://localhost:5173  (Vite default, NOT 3000)
```
Build: npm run build | Preview: npm run preview
Deploy: Vercel / Netlify — Build: npm run build, Output: dist

## Contact form — WhatsApp radio + Email radio + YOU get email
- Visitor picks 💬 WhatsApp or ✉️ Email radio, clicks Send
- 1) Saved to Supabase (if configured) for realtime admin
- 2) Email to YOU via FormSubmit (FREE, NO API KEY): POST to https://formsubmit.co/ajax/akashok0766@gmail.com
  FIRST TIME: FormSubmit emails YOU a confirmation link — click "Activate" once. After that, every form sends to your Gmail automatically.
- 3) Opens WhatsApp (wa.me/919987360453) OR mailto as backup, per radio choice
- Want Resend instead (professional From domain)? Add a Vercel/Netlify serverless function with RESEND_API_KEY — ask me.

## Realtime visitors (optional, Supabase)
1. supabase.com > New Project (free)
2. SQL Editor > paste supabase-schema.sql > Run
3. Database > Replication > enable Realtime for visits + messages
4. Settings > API > copy URL + anon key > create .env from .env.example
5. npm run dev > open #admin — new visitors appear live, no refresh.

## Why this fixes your Bun error
Your Bun binary at ~/.bun/bin/bun was corrupted (zsh tried to read the binary as a script). This project does NOT use Bun at all — only Node + npm + Vite.



ssh-keygen -t ed25519 -C "akashok0766@gmail.com" -f ~/.ssh/id_ed25519 -N ""
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
Generating public/private ed25519 key pair.
Created directory '/Users/ashokkumar/.ssh'.
Your identification has been saved in /Users/ashokkumar/.ssh/id_ed25519
Your public key has been saved in /Users/ashokkumar/.ssh/id_ed25519.pub
The key fingerprint is:
SHA256:Au4mVgX53O+MR7+3f6KgtLMLLA4Wu6KK8cFV+mYQ77o akashok0766@gmail.com
The key's randomart image is:
+--[ED25519 256]--+
|    ..           |
|    ..           |
|    ooo.         |
|   . Bo .        |
|  . * o S.       |
| . * = .  o      |
|. O + B .=..     |
|o= B = ooo+.. o .|
|*.o E.  ==  o+.+o|
+----[SHA256]-----+
Agent pid 76983
Identity added: /Users/ashokkumar/.ssh/id_ed25519 (akashok0766@gmail.com)
ashokkumar@MacBookPro ashok-portfolio-vite-npm-no-bun % 