# putra-anambas-shipping

Static HTML/CSS/JS website for https://www.putra-anambas.com.

## cPanel deployment

Upload `.htaccess` alongside `index.html` in the domain document root, with the
other HTML files and `assets/`. Apache must allow mod_rewrite and ErrorDocument
directives through .htaccess, and the domain must have a valid TLS certificate.

The Apache configuration redirects HTTP and non-www requests to
`https://www.putra-anambas.com` with status 301, except for
`.well-known/` resources needed for certificate validation. Existing files and
directories are served normally after HTTPS enforcement. `/about`, `/contact`,
and `/gallery` (including trailing slashes) redirect to their `.html` files.
Remove conflicting legacy WordPress directories for those three page names.

Indexed legacy URLs are mapped to the corresponding new pages:

- `https://www.putra-anambas.com/about` → `https://www.putra-anambas.com/about.html`
- `https://www.putra-anambas.com/contact` → `https://www.putra-anambas.com/contact.html`

Both mappings also support a trailing slash and preserve query parameters.
The rules take effect only after uploading the project to the live cPanel site.

`ErrorDocument 404 /index.html` displays the homepage for missing URLs while
keeping the HTTP 404 status. The homepage uses `<base href="/">` so assets and
links resolve correctly even when the missing URL contains nested directories.
