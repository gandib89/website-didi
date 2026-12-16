// Photo paths in content are relative to public/assets/ unless they start with "/".
export const assetUrl = (path: string) => (path.startsWith('/') ? path : `/assets/${path}`)
