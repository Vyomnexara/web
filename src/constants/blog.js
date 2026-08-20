import { useIsIT } from '../context/VerticalContext'

/* Blog lives under each vertical so the navbar, chooser and theme stay
   consistent: /blog for advisory, /it/blog for IT. */
export const useBlogBase = () => (useIsIT() ? '/it/blog' : '/blog')
