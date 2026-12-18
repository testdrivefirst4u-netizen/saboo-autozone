These three route-level loading.jsx skeletons were taken out of app/ because
any loading.jsx above a dynamic route makes Next.js start streaming a
"200 OK" response before the page can call notFound(). The result was that
unknown vehicle / blog URLs answered 200 instead of 404 (soft 404s).

The pages are now pre-rendered (generateStaticParams), so the skeletons were
rarely shown anyway. To restore one, copy it back as loading.jsx:

  vehicles-[id]-loading.jsx.txt  -> app/(vehicles)/[id]/loading.jsx
  blogs-loading.jsx.txt          -> app/(pages)/blogs/loading.jsx
  blogs-[slug]-loading.jsx.txt   -> app/(pages)/blogs/[slug]/loading.jsx
