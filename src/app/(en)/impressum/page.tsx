import ImpressumView from '@/views/ImpressumView'
import { pageMetadata } from '@/lib/seo'
import { getDictionary } from '@/i18n'

const t = getDictionary('en').impressum

export const metadata = pageMetadata({ title: t.metaTitle, description: t.metaDescription, path: '/impressum', locale: 'en' })

export default function Page() {
  return <ImpressumView locale="en" />
}
