---
layout: post
title: Reduce the shadowed window border effect in KDE
date: 2021-12-11 18:18
categories: [computer]
tags: [kde]
mathjax: false
---

My favorite KDE workspace theme is Breeze. It has a soft tint with not too high contrast, which makes my eyes feel comfortable with less strain when I’m immersed in algorithm development or document writing. By default, the Breeze theme adds a shadow effect to the borders of a window, so that the window looks less stiff, which is elegant. However, when I take a snapshot of the window using Spectacle, the default screenshot tool provided by KDE, the width of the shadow seems too thick as shown below.

![](/figures/101087-20211211181748107-1983335535.png "Thick shadow added by Breeze to window borders.")

Figure 1 Thick shadow added by Breeze to window borders.

To make the shadow thinner or even fully disable it, we need to open `System Settings` and go to `Appearance → Application Style → Window Decorations`. Then click the `Configure Breeze` button.

![](/figures/101087-20211211181748184-1533501854.png "Configure the widget style of Breeze.")

Figure 2 Configure the widget style of Breeze.

In the `Shadows` page of the opened dialogue, we can set the size, strength and color of the shadow. It can be seen that the shadow around the dialogue now becomes much thinner than that in Figure 1.

![](/figures/101087-20211211181748087-583020945.png "Configure the shadow effect.")

Figure 3 Configure the shadow effect.

{{ "2021-12-11-reduce-the-shadowed-window-border-effect-in-kde" | backlink }}
