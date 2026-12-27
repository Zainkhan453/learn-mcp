# Check of step-01-hello-world before commit

Checked on 2026-12-27 with the work-checker skill. Pass and fail from the code are in [`step-check.md`](step-check.md) (no AI in it, saved unedited). The checker's own self-test crashed on this Windows PC, so treat its code half with care.

## 1. What the code found

4 exceptions, all about the checker or about not having committed yet:

- [ ] **"Git: no package-lock.json committed: pin versions"**. The file exists; include it in your commit.
- [ ] **"`npm typecheck` exited with code 127"**. The checker can't start `npm` on Windows. Run by hand, `npm run typecheck` exited 0.
- [ ] **"`npm test` exited with code 127"**. Same cause. Run by hand, `npm test` passed (1 of 1). The earlier Windows block on `vite-plus` is fixed by using plain Vite, and `cf build` completes.
- [ ] **"The live server ... HTTP 403 ... Error 1010"**. Cloudflare refuses the checker's client. The same `tools/list` call with `curl` returned HTTP 200 with `greet` and `get_time`.

## 2. Claude's review: leads to check yourself

- [ ] **How to run it is still missing** from `NOTES.md` "What I built and how to run it": `npm install`, `npm run dev`, `npm test`, `npm run deploy`.
- [ ] **Route.** `NOTES.md` says "Route: Semester edition". If you are not taking it in a class, the route is "On my own".

## 3. Not checked

Your fork's sync and push state on GitHub, and the tag (not made yet).

## 4. Your decisions

- [ ] Leave the `.agents/` folder at the repo root out of this commit.
