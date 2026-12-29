import { notFound } from 'next/navigation'
import CampaignPlanDetailPage from '@/views/CampaignPlanDetailPage'
import { getStrategyPlanBySlug, getStrategyPlanSlugs } from '@/data/strategyPlans'
import { clampMetaDescription, withBrandSuffix } from '@/lib/seo/metadata'

export const dynamicParams = false

export function generateStaticParams() {
  return getStrategyPlanSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const plan = getStrategyPlanBySlug(slug)

  if (!plan) {
    return {}
  }

  const title = withBrandSuffix(`${plan.client} — ${plan.title}`, ' | Frame Cipher')
  const description = clampMetaDescription(plan.summary)

  return {
    title,
    description,
    alternates: {
      canonical: `/campaign-plans/${plan.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/campaign-plans/${plan.slug}`,
    },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const plan = getStrategyPlanBySlug(slug)

  if (!plan) {
    notFound()
  }

  return <CampaignPlanDetailPage plan={plan} />
}
