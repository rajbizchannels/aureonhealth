import Link from 'next/link'
import JsonLd, { breadcrumbSchema } from '@/components/JsonLd'
import { site } from '@/lib/site'
import { type Locale, getDictionary, localePath } from '@/i18n'

// Legal notice (Impressum) under § 5 DDG and § 18(2) MStV.
export default function ImpressumView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const i = t.impressum
  const a = site.address
  const country = i.country

  const Address = () => (
    <>
      {a.street}
      <br />
      {a.postalCode} {a.locality}
      <br />
      {country}
    </>
  )

  return (
    <div className="bg-white">
      <JsonLd
        data={breadcrumbSchema([
          { name: t.breadcrumbs.home, path: localePath(locale, '/') },
          { name: i.title, path: localePath(locale, '/impressum') },
        ])}
      />
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-aureon-blue md:text-5xl">{i.title}</h1>
        <p className="mt-4 text-gray-600">{i.intro}</p>

        {i.germanNote && (
          <p className="mt-4 rounded-xl bg-aureon-beige px-4 py-3 text-sm text-gray-700">
            {i.germanNote}{' '}
            <Link href={localePath('de', '/impressum')} hrefLang="de" className="font-semibold text-aureon-ocean underline">
              {i.germanLink}
            </Link>
          </p>
        )}

        <div className="mt-10 space-y-8 text-gray-700">
          <div>
            <p className="text-xl font-semibold text-aureon-blue">{site.company}</p>
            <p>{i.form}</p>
            <p className="mt-2">
              {i.ownerLabel}: {site.legal.owner}
            </p>
            <p className="mt-2">
              <Address />
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-aureon-blue">{i.contactTitle}</h2>
            <p className="mt-2">
              {i.phone}:{' '}
              <a href={`tel:${site.phoneE164}`} className="text-aureon-ocean underline">
                {site.phone}
              </a>
              <br />
              {i.email}:{' '}
              <a href={`mailto:${site.email}`} className="text-aureon-ocean underline">
                {site.email}
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-aureon-blue">{i.vatTitle}</h2>
            <p className="mt-2">
              {i.vatText} {site.legal.vatId}
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-aureon-blue">{i.responsibleTitle}</h2>
            <p className="mt-2">{i.responsibleText}</p>
            <p className="mt-2">
              {site.legal.owner}
              <br />
              <Address />
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-aureon-blue">{i.disputeTitle}</h2>
            <p className="mt-2">{i.disputeText}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
