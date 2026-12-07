# adithyaka3.github.io

Personal academic website, built by GitHub Pages with Jekyll. Pushing to `main`
publishes the site; there is no other build step.

## Where things live

| To change…                         | Edit                                   |
| ---------------------------------- | -------------------------------------- |
| Bio on the About page              | `index.md`                             |
| News items                         | `_data/news.yml`                       |
| Honors                             | `_data/honors.yml`                     |
| Publications, posters, talks       | `_data/publications.yml`               |
| Research and project descriptions  | `research.md`                          |
| Teaching                           | `teaching.md`                          |
| CV                                 | replace `cv.pdf` (keep the file name)  |
| Name, links, navigation, photo     | `_config.yml`                          |
| Styles                             | `assets/css/main.css`                  |

**Adding a publication:** copy the commented example at the top of
`_data/publications.yml`, put it first in the list, and fill in the fields.
`type` decides the section (paper, preprint, manuscript, poster, talk), and
`selected: true` also lists it on the About page.

**After pushing:** the site updates in about a minute. If it doesn't, open the
repository's Actions tab; a failed "pages build and deployment" run shows the
error (usually a YAML value containing `: ` that needs double quotes).

**Adding a photo:** save a roughly square image as `assets/img/profile.jpg`
and uncomment the `photo:` line in `_config.yml`.

**CV:** the CV links open `cv.pdf` in a new tab, where the browser shows it
with its own PDF viewer. To update the CV, replace `cv.pdf` and keep the file
name.

## Preview locally (optional)

GitHub Pages builds with Ruby 3.3 and Jekyll 3.10. With Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000>.
