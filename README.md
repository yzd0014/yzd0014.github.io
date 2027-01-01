# Yitong Dai

[Research portfolio](https://yzd0014.github.io/) built from [al-folio v0.16.3](https://github.com/alshedivat/al-folio/tree/v0.16.3). This version customizes the self-contained theme’s layouts and project grid, keeps its Jekyll collections, selected publications, Jekyll Scholar and blog, and removes unused demonstration content and plugins.

## Make changes

- Edit the biography in `_pages/about.md`.
- Add papers to `_bibliography/papers.bib`. Set `selected = {true}` for the homepage. The spinal networks paper links directly to its PDF from `_includes/spinal.liquid`. The old report page redirects bookmarked visits to the same PDF.
- Copy a file from `_projects` to add a project. Give it a unique permalink. Use a category from `_pages/projects.html`. The optional `featured` number controls the homepage order.
- For project cards that open a PDF directly, add a row to `_data/project_reports.yml` and point `redirect` to the PDF.
- Blog posts go in `_posts/YYYY-MM-DD-slug.html` or Markdown files. Keep old permalinks unchanged.
- Replace `assets/pdf/CV.pdf` to update the CV. Legacy links use their original paths under uploads/. Images and PDFs in this repository are public.

## Preview and publish

Use Ruby 3.3 with Bundler and the native build tools for your operating system.

```sh
bundle install
bundle exec jekyll serve
```

Preview at http://localhost:4000. Run `python scripts/check.py _site` after a build to check local links. Commit one logical change at a time. Pushing to `main` starts the GitHub Pages build and link check. A failed build leaves the existing site online.

## Restore a change

In GitHub Desktop, open History, right-click a commit, choose **Revert Changes in Commit**, then push. For an uncommitted edit, review the diff in Changes before discarding that individual file.

The included MIT license applies to al-folio. Portfolio text, research, photographs, publications and third-party materials remain with their respective owners.
