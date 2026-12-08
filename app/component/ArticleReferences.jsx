export default function ArticleReferences({ sources = [], relatedSites = [] }) {
  const isExternalLink = ({ title, url }) =>
    title?.trim() && /^https?:\/\//i.test(url) && URL.canParse(url);
  const uniqueLinks = (links) =>
    [...new Map(links.filter(isExternalLink).map((link) => [link.url, link])).values()];

  const references = uniqueLinks(sources);
  const referenceUrls = new Set(references.map(({ url }) => url));
  const sites = uniqueLinks(relatedSites).filter(({ url }) => !referenceUrls.has(url));

  if (!references.length && !sites.length) return null;

  return (
    <aside className="my-8 space-y-5 border-t border-gray-200 pt-6">
      {references.length > 0 && (
        <ReferenceList title="Sources &amp; References" links={references} />
      )}
      {sites.length > 0 && (
        <ReferenceList title="Official Sites &amp; Publications" links={sites} />
      )}
    </aside>
  );
}

function ReferenceList({ title, links }) {
  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      <ul className="list-disc space-y-2 pl-5 text-sm">
        {links.map(({ title, url }) => (
          <li key={url}>
            <a href={url} className="wrap-break-word underline underline-offset-2">
              {title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
