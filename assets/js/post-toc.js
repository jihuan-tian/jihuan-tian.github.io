(function () {
  "use strict";

  var SIDE_LAYOUT_QUERY = "(min-width: 64em)";
  var tocRoot = document.getElementById("post-toc");
  var tocMenu = document.getElementById("toc-menu");
  var post = document.querySelector("article.post");
  var content = document.querySelector(".post-content");

  if (!tocRoot || !tocMenu || !post || !content) {
    return;
  }

  var details = tocRoot.querySelector(".toc-details");
  var headings = collectHeadings(content);

  if (headings.length === 0) {
    tocRoot.remove();
    return;
  }

  var usedIds = {};
  headings.forEach(function (heading) {
    ensureHeadingId(heading, usedIds);
  });

  tocMenu.replaceWith(buildMenu(headings));
  tocMenu = document.getElementById("toc-menu") || tocRoot.querySelector(".toc__menu");

  hideInlineContents(content);
  tocRoot.hidden = false;
  post.classList.add("has-toc");
  syncDetailsOpen();
  typesetMath(tocRoot);
  bindActiveSection(headings);
  bindMobileToggle();

  window.addEventListener("resize", syncDetailsOpen);

  function collectHeadings(root) {
    return Array.prototype.filter.call(
      root.querySelectorAll("h1, h2, h3, h4, h5, h6"),
      function (heading) {
        if (heading.closest(".tableofcontents")) {
          return false;
        }
        var text = normalizeText(heading.textContent);
        if (!text) {
          return false;
        }
        if (
          heading.classList.contains("likesectionHead") &&
          /^contents$/i.test(text)
        ) {
          return false;
        }
        return true;
      }
    );
  }

  function headingLevel(heading) {
    return parseInt(heading.tagName.charAt(1), 10);
  }

  function normalizeText(text) {
    return String(text || "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function slugify(text) {
    var slug = normalizeText(text)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "");
    return slug || "section";
  }

  function ensureHeadingId(heading, used) {
    var existing = heading.id;
    if (!existing) {
      var anchor = heading.querySelector("a[id]");
      if (anchor && anchor.id) {
        existing = anchor.id;
      }
    }
    if (!existing) {
      existing = slugify(heading.textContent);
    }

    var unique = existing;
    var suffix = 2;
    while (used[unique] || idTakenByOther(unique, heading)) {
      unique = existing + "-" + suffix;
      suffix += 1;
    }

    heading.id = unique;
    used[unique] = true;
    heading.classList.add("toc-heading");
    return unique;
  }

  function idTakenByOther(id, heading) {
    var node = document.getElementById(id);
    if (!node) {
      return false;
    }
    return node !== heading && !heading.contains(node);
  }

  function headingLabelHtml(heading) {
    var clone = heading.cloneNode(true);
    Array.prototype.forEach.call(clone.querySelectorAll("a[id]"), function (anchor) {
      if (!anchor.getAttribute("href") && !normalizeText(anchor.textContent)) {
        anchor.parentNode.removeChild(anchor);
      }
    });
    return clone.innerHTML.trim();
  }

  function buildMenu(items) {
    var rootUl = document.createElement("ul");
    rootUl.className = "toc__menu";
    rootUl.id = "toc-menu";

    var stack = [{ level: 0, ul: rootUl }];

    items.forEach(function (heading) {
      var level = headingLevel(heading);
      while (stack.length > 1 && level <= stack[stack.length - 1].level) {
        stack.pop();
      }

      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.innerHTML = headingLabelHtml(heading);
      li.appendChild(link);
      stack[stack.length - 1].ul.appendChild(li);

      var childUl = document.createElement("ul");
      li.appendChild(childUl);
      stack.push({ level: level, ul: childUl });
    });

    Array.prototype.forEach.call(rootUl.querySelectorAll("ul"), function (ul) {
      if (!ul.children.length) {
        ul.parentNode.removeChild(ul);
      }
    });

    return rootUl;
  }

  function hideInlineContents(root) {
    Array.prototype.forEach.call(root.querySelectorAll(".tableofcontents"), function (toc) {
      toc.hidden = true;
    });
    Array.prototype.forEach.call(root.querySelectorAll("h3.likesectionHead"), function (heading) {
      if (/^contents$/i.test(normalizeText(heading.textContent))) {
        heading.hidden = true;
      }
    });
  }

  function isSideLayout() {
    return window.matchMedia(SIDE_LAYOUT_QUERY).matches;
  }

  function syncDetailsOpen() {
    if (!details) {
      return;
    }
    details.open = isSideLayout();
  }

  function bindMobileToggle() {
    if (!details) {
      return;
    }

    details.addEventListener("toggle", function () {
      if (isSideLayout() && !details.open) {
        details.open = true;
      }
    });

    tocRoot.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (!link || isSideLayout()) {
        return;
      }
      details.open = false;
    });
  }

  function bindActiveSection(items) {
    var ticking = false;

    function updateActive() {
      ticking = false;
      var current = items[0];
      var offset = 24;

      for (var i = 0; i < items.length; i += 1) {
        if (items[i].getBoundingClientRect().top - offset <= 0) {
          current = items[i];
        } else {
          break;
        }
      }

      Array.prototype.forEach.call(tocRoot.querySelectorAll("li.active"), function (item) {
        item.classList.remove("active");
      });

      if (!current) {
        return;
      }

      var activeLink = tocRoot.querySelector('a[href="#' + cssEscape(current.id) + '"]');
      if (activeLink && activeLink.parentNode) {
        activeLink.parentNode.classList.add("active");
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    updateActive();
  }

  function cssEscape(value) {
    if (window.CSS && typeof window.CSS.escape === "function") {
      return window.CSS.escape(value);
    }
    return String(value).replace(/"/g, '\\"');
  }

  function typesetMath(element) {
    if (window.MathJax && MathJax.Hub && typeof MathJax.Hub.Queue === "function") {
      MathJax.Hub.Queue(["Typeset", MathJax.Hub, element]);
    }
  }
})();
