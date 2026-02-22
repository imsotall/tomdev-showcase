# Vercel Deployment Guide

## Quick Deploy (Interactive)

```bash
cd system/mobile-platform/showcase
vercel login
vercel link
vercel --prod
```

## Environment Variables

Set these in Vercel dashboard or via CLI:

```bash
vercel env add NEXT_PUBLIC_API_URL production
# Enter: https://api.tomdev.intheclouds.digital
# (or your actual production API URL)

vercel env add NEXT_PUBLIC_SITE_URL production
# Enter: https://showcase.tomdev.intheclouds.digital
```

## Post-Deploy Verification

1. **Visit the deployed URL** - Check all pages load
2. **Test mobile view** - Open on phone or use browser dev tools
3. **Test contact form** - Submit a form, verify lead is created
4. **Check SEO** - Visit `/sitemap.xml` and `/robots.txt`
5. **Test social preview** - Use https://cards-dev.twitter.com/validator

## Expected URLs

- Production: `https://showcase.tomdev.intheclouds.digital`
- Preview: `https://showcase-[git-branch].vercel.app`

## Rollback (if needed)

```bash
vercel rollback
```

## Monitoring

- Vercel dashboard: https://vercel.com/dashboard
- Analytics available after first traffic
- Logs available in dashboard under "Deployments"

## Custom Domain

Add custom domain in Vercel dashboard:
1. Go to Project Settings → Domains
2. Add `showcase.tomdev.intheclouds.digital`
3. Update DNS records as shown in Vercel

---

**Status:** Ready for deployment
**Last Updated:** 2026-02-22
