# Moving AlgoViz to its own domain

The site is ready for a domain of its own. Nothing in the code has to change:
one repository variable tells every deploy where the site lives.

1. **Buy the domain** from any registrar.
2. **Point it at GitHub Pages** in the registrar's DNS settings. For a name with
   something in front, like `viz.example.com`, add a `CNAME` record that points
   at `jatin389.github.io`. For a bare name, like `example.com`, GitHub lists the
   addresses to use in
   [its guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. **Set the variable** in the repository: Settings, then Secrets and variables,
   then Actions, then Variables. Name it `CUSTOM_DOMAIN` and give it the bare
   name, such as `viz.example.com`, with no `https://`.
4. **Run the deploy** for `main` from the Actions tab.
5. **Turn on HTTPS** in Settings, then Pages, once GitHub offers it. That can
   take a while after the DNS change.

GitHub then redirects the old `jatin389.github.io/algoviz/` addresses to the new
domain, so links and embeds people already have keep working.

Set the variable rather than typing the domain in under Pages alone. A deploy
replaces everything at the site's root, so a domain set only there is lost the
next time `main` deploys. It also has to be built differently: the site sits at
`/` on its own domain and at `/algoviz/` on GitHub's.

## After the move

- Previews of open branches need one new push each to load at the new address.
- Add the site to [Google Search Console](https://search.google.com/search-console)
  and give it the sitemap, `https://<domain>/sitemap.xml`. This works on the
  GitHub address too, and it is what asks Google to list the pages.
