---
layout: last-line
permalink: /blog/
title: Blog
description: A few things I want to think through for myself.
nav: true
nav_order: 4
---

<section class="wrap archive">
  <header>
    <h1>Blog<span>.</span></h1>
  </header>
  {% for post in site.posts %}
    <article>
      <a class="entry" href="{{ post.url | relative_url }}">
        {% if post.cover %}
          <div class="thumbnail">
            <img src="{{ post.cover | relative_url }}" alt="" {% unless forloop.first %}loading="lazy"{% endunless %}>
          </div>
        {% endif %}
        <div class="entry-copy">
          <div class="meta">
            <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%b %-d, %Y' }}</time>
            <span>{% include reading-time.liquid post=post %}</span>
          </div>
          <h2>{{ post.title | escape }}</h2>
          {% if post.description %}<p>{{ post.description | escape }}</p>{% endif %}
          <span class="text-link">Read article <span aria-hidden="true">→</span></span>
        </div>
      </a>
    </article>
  {% endfor %}
</section>
