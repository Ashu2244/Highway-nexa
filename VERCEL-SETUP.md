# Deploy: Git on Ashu2244 + Vercel on other account

Code stays on **Ashu2244/Highway-nexa**.  
Site deploys to the **other** Vercel account via token (no repo transfer).

## One-time setup (Vercel account — 2244Ashu / other email)

### 1. Create empty project on Vercel
1. Login to Vercel (other email)
2. **Add New → Project**
3. Prefer **Import** only if needed — OR create project without Git:
   - Skip Git / deploy once via CLI, then use Actions
4. Project name: `highway-nexa`

Easiest path:
1. On your laptop (while logged into that Vercel account in browser):
   ```bash
   cd aspizo-website
   npx vercel login
   npx vercel
   ```
   Link/create project `highway-nexa`, then:
   ```bash
   npx vercel --prod
   ```

### 2. Create Vercel token
1. Vercel → [https://vercel.com/account/tokens](https://vercel.com/account/tokens)
2. **Create** → name: `highway-nexa-github`
3. Copy the token

### 3. Get Org + Project IDs
After first CLI link, open `.vercel/project.json` locally, OR:

Vercel project → **Settings → General**:
- **Project ID**
- Team/Org ID (Settings → General / team URL)

### 4. Add GitHub secrets (Ashu2244 repo)
Repo: `Ashu2244/Highway-nexa` → **Settings → Secrets and variables → Actions → New repository secret**

| Secret name | Value |
|-------------|--------|
| `VERCEL_TOKEN` | token from step 2 |
| `VERCEL_ORG_ID` | org/team id |
| `VERCEL_PROJECT_ID` | project id |

Also ensure the workflow can read them — the official action style uses:

```
VERCEL_ORG_ID
VERCEL_PROJECT_ID
VERCEL_TOKEN
```

Update workflow env if using `vercel pull` — it needs:

```yaml
env:
  VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
  VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}
  VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

### 5. Push to Ashu2244
Every `git push origin main` → GitHub Action → deploys to other Vercel account.

## Manual deploy (without Actions)
On laptop, logged into Vercel account:

```bash
npx vercel login
npx vercel --prod
```
