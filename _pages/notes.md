---
layout: single
title: "Notes"
permalink: /notes/
author_profile: true
classes: wide
---

<style>
.books-section {
  margin-top: 25px;
}

.books-section summary {
  font-size: 1.25em;
  font-weight: 600;
  cursor: pointer;
  padding: 16px 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.books-section summary:hover {
  background-color: rgba(128, 128, 128, 0.1);
}

.books-count {
  float: right;
  font-size: 0.75em;
  font-weight: 400;
  opacity: 0.7;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 30px;
  margin-top: 30px;
}

.book-card {
  text-align: center;
  padding: 12px;
  border-radius: 10px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.book-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
}

.book-card img {
  width: 145px;
  max-width: 100%;
  height: 215px;
  object-fit: contain;
  border-radius: 5px;
  filter: drop-shadow(2px 4px 5px rgba(0, 0, 0, 0.2));
}

.book-title {
  font-size: 0.95em;
  font-weight: 600;
  margin-top: 14px;
  line-height: 1.4;
}

.book-author {
  font-size: 0.8em;
  opacity: 0.8;
  margin-top: 5px;
}

.book-date {
  font-size: 0.72em;
  opacity: 0.65;
  margin-top: 8px;
}

@media (max-width: 600px) {
  .books-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .book-card img {
    height: 180px;
  }
}
</style>

<details class="books-section" open>

  <summary>
    📚 Books Read
    <span class="books-count">
      {{ site.data.books | size }} books
    </span>
  </summary>

  <div class="books-grid">

    {% assign sorted_books = site.data.books | sort: "date" | reverse %}

    {% for book in sorted_books %}

    <div class="book-card">

      <img
        src="{{ book.cover | escape }}"
        alt="{{ book.title | escape }}"
        loading="lazy">

      <div class="book-title">
        {{ book.title | escape }}
      </div>

      <div class="book-author">
        {{ book.author | escape }}
      </div>

      <div class="book-date">
        {{ book.date | date: "%B %Y" }}
      </div>

    </div>

    {% endfor %}

  </div>

</details>
