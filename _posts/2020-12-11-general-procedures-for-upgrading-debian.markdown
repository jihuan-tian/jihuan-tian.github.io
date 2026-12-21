---
layout: post
title: General procedures for upgrading Debian
date: 2020-12-11 12:39
categories: [computer]
tags: [linux]
mathjax: false
---

1. System backup.
2. Check package status: show any packages which have a status of `Half-Installed` or `Failed-Config`, and those with any error status.

   

```bash
$ dpkg --audit
```

3. Inspect the status of all the packages on your system using `aptitude` GUI or `dpkg` on the command line.

   

```bash
$ dpkg -l | pager
$ dpkg --get-selections "*" > curr-pkgs.txt
```

4. Check packages that are held by `aptitude`.

   

```bash
$ aptitude search "~ahold"
```

5. Set those packages held by `aptitude` to `unhold` state.

   

```bash
$ aptitude unhold package_name
```

6. Check packages that are held by `apt-get`.

   

```bash
$ dpkg --get-selections | grep 'hold$'
```

7. Set those packages held by `apt-get` to `install` state.

   

```bash
$ echo package_name install | dpkg --set-selections
```

8. Remove or comment "proposed-updates" section in `/etc/apt/sources.list`.
9. Change the version name in `sources.list`, then update the package index.

   

```bash
$ apt-get update
```

10. Perform minimal system upgrade.

    

```bash
$ apt-get upgrade
```

11. Perform full system upgrade.

    

```bash
$ apt-get dist-upgrade
```

{{ "2020-12-11-general-procedures-for-upgrading-debian" | backlink }}
