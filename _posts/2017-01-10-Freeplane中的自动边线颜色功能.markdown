---
layout: post
title: Freeplane中的自动边线颜色功能
date: 2017-01-10 14:55
categories: [computer]
tags: [freeplane]
mathjax: false
slug: automatic-edge-color-in-freeplane
---

今天我将电脑上的Freeplane从1.3.11升级到了1.5.18。发现新版本已经没有了1.3.11中的菜单选项Format → “Automatic edge color”。搜索了一下才发现，该功能其实并未取消，而是出现在了Properties panel中（如下图所示）。

![](/figures/101087-20170110145233806-328009773.png)

可以看出，与以往的版本相比， “Automatic edge color”这一功能多出了几个选项：

- For branches：对每一个分支应用不同的颜色。

![](/figures/101087-20170110145327994-176400716.png)

- For levels：对处于不同层级（思维导图树的深度）的节点用不同的颜色。

![](/figures/101087-20170110145344197-1545916698.png)

- For columns：含义未知

![](/figures/101087-20170110145359603-1127186356.png)

- On branch creation：除根节点外所有原先的节点边线全部变灰，只有新生成的节点边线才会自动变色。

![](/figures/101087-20170110145417369-1450073637.png)

{{ "2017-01-10-Freeplane中的自动边线颜色功能" | backlink }}
