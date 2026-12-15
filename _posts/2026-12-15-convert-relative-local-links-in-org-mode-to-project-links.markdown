---
layout: post
title: Convert relative local links in Org mode to project links
date: 2026-12-15
categories: [computer]
tags: [org-mode]
mathjax: false
---

I want to convert all relative local links in my Org files to links relative to associated project root directories. This will make it easier for me to localize target files or directories. And when the project folder is moved to a difference place, these links are still valid.

To achieve this, I&rsquo;ve created a new link type `proj:` in Org mode. Three functions `tjh/project-link-follow`, `tjh/project-link-complete` and `tjh/project-link-preview` are created to handle following, completion and preview link operations. The preview handler is necessary when a link target is an image which needs to be previewed in Org mode.

```elisp
(org-link-set-parameters
 "proj"
 :follow #'tjh/project-link-follow
 :complete #'tjh/project-link-complete
 :preview #'tjh/project-link-preview)
```

Then a link like `proj:<project-name>:<relative-link-to-project-root>` can be recognized by Org mode.

Meanwhile, I also let Org mode handle `proj:run:<project-name>:<relative-link-to-project-root>`, which I use it for file system directories, when I export Org contents to a LaTeX document. Such links will be converted to `\href{run:relative-path-to-target-dir}`, so that it can be directly opened from a PDF viewer.

{{ "2026-12-15-convert-relative-local-links-in-org-mode-to-project-links" | backlink }}
