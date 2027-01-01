---
layout: single
title: "Notes"
permalink: /notes/
author_profile: true
classes: wide
---

<style>

/* Knowledge heading */

.knowledge-heading {
  font-size: 1.5em;
  font-weight: 600;
  margin-top: 25px;
  padding-bottom: 10px;
  border-bottom: 2px solid #52adc8;
}

/* Book section */   
.books-section {
  margin-top: 25px;
}

.year-divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 40px 0 25px;
  font-size: 1.3em;
  font-weight: 600;
  letter-spacing: 2px;
}

.year-divider::before,
.year-divider::after {
  content: "";
  flex: 1;
  border-bottom: 1.5px solid #ccc;
}

.year-divider::before {
  margin-right: 20px;
}

.year-divider::after {
  margin-left: 20px;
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

.coding-section {
  margin-top: 25px;
}

.coding-section > summary {
  font-size: 1.25em;
  font-weight: 600;
  cursor: pointer;
  padding: 16px 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.coding-section > summary:hover {
  background-color: rgba(128, 128, 128, 0.1);
}

.coding-count {
  float: right;
  font-size: 0.75em;
  font-weight: 400;
  opacity: 0.7;
}

.coding-category {
  margin: 15px 0 15px 20px;
}

.coding-category > summary {
  font-size: 1em;
  font-weight: 600;
  cursor: pointer;
  padding: 14px 18px;
  border: 1px solid #ddd;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.coding-category > summary:hover {
  background-color: rgba(128, 128, 128, 0.1);
}

.coding-category[open] > summary {
  border-left: 4px solid #52adc8;
}

.coding-card {
  margin: 18px 0 18px 20px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 10px;
  transition: transform 0.25s ease,
              box-shadow 0.25s ease;
}

.coding-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.coding-title {
  font-size: 1em;
  font-weight: 600;
  margin-bottom: 6px;
}

.coding-date {
  font-size: 0.75em;
  opacity: 0.65;
  margin-bottom: 12px;
}

.coding-description {
  font-size: 0.88em;
  line-height: 1.7;
  margin-bottom: 12px;
}

.coding-tag {
  display: inline-block;
  padding: 4px 10px;
  margin: 4px 5px 4px 0;
  border-radius: 5px;
  background-color: rgba(82, 173, 200, 0.12);
  font-size: 0.72em;
}

.coding-link {
  display: inline-block;
  margin-top: 12px;
  margin-right: 12px;
  padding: 6px 14px;
  border: 1px solid #52adc8;
  border-radius: 5px;
  font-size: 0.8em;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.coding-link:hover {
  background-color: #52adc8;
  color: white;
  text-decoration: none;
}

@media (max-width: 600px) {
  .coding-category {
    margin-left: 8px;
  }

  .coding-card {
    margin-left: 8px;
    padding: 14px;
  }
}

.platform-section {

.platform-section > summary {
  cursor: pointer;
  padding: 14px;
  font-size: 0.95em;
  font-weight: 600;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.platform-section > summary:hover {
  background-color: rgba(82, 173, 200, 0.08);
}

.problem-card {
  margin: 12px 0 12px 15px;
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.problem-title {
  font-size: 0.9em;
  font-weight: 600;
  margin-bottom: 8px;
}

.problem-info {
  font-size: 0.75em;
  opacity: 0.75;
  margin-bottom: 10px;
}

.solution-button {
  display: inline-block;
  background: transparent;
  color: inherit;
  border: 1px solid #52adc8;
  padding: 7px 14px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.8em;
  margin-right: 8px;
  text-decoration: none;
}

.solution-button:hover {
  background-color: #52adc8;
  color: white;
}

.solution-code {
  background-color: #1e1e1e;
  color: #d4d4d4;
  padding: 20px;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 0.8em;
  line-height: 1.6;
  margin-top: 15px;
  white-space: pre;
}

.solved-count {
  float: right;
  font-size: 0.85em;
  font-weight: 400;
  opacity: 0.7;
}

.cp-search {
  width: 100%;
  box-sizing: border-box;
  padding: 12px;
  margin: 20px 0 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 0.9em;
  background: transparent;
  color: inherit;
}

@media (max-width: 600px) {
  .platform-section,
  .problem-card {
    margin-left: 5px;
  }
}

</style>

<h2 class="knowledge-heading">🧠 Knowledge</h2>

<details class="books-section">

  <summary>
    📚 Books Read
    <span class="books-count">
      {{ site.data.books | size }} books
    </span>
  </summary>

  {% assign current_year = "" %}

  {% for book in site.data.books %}

    {% assign book_year = book.date | split: " " | last | default: "Undated" %}

    {% if book_year != current_year %}

      {% unless forloop.first %}
        </div>
      {% endunless %}

      <div class="year-divider">
        {{ book_year }}
      </div>

      <div class="books-grid">

      {% assign current_year = book_year %}

    {% endif %}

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
        {{ book.date }}
      </div>

    </div>

    {% if forloop.last %}
      </div>
    {% endif %}

  {% endfor %}

</details>

<!-- CODING SECTION -->

<details class="coding-section">

  <summary>
    💻 Coding
    <span class="coding-count">
      {{ site.data.coding | size }} projects
    </span>
  </summary>

  <details class="coding-category" id="competitive-programming">

  <summary>
    🏆 Competitive Programming
    <span class="coding-count" id="total-solved"></span>
  </summary>

  <div id="competitive-content">
    <p>Loading solutions...</p>
  </div>

</details>

  {% assign categories = site.data.coding | group_by: "category" %}

  {% for category in categories %}

    <details class="coding-category">

      <summary>
        {{ category.name | escape }}

        <span class="coding-count">
          {{ category.items | size }}
        </span>
      </summary>

      {% assign projects = category.items | sort: "date" | reverse %}

      {% for project in projects %}

        <div class="coding-card">

          <div class="coding-title">
            {{ project.title | escape }}
          </div>

          <div class="coding-date">
            {{ project.date | date: "%B %Y" }}
          </div>

          <div class="coding-description">
            {{ project.description | escape }}
          </div>

          <div>

            {% for tag in project.tags %}

              <span class="coding-tag">
                {{ tag | escape }}
              </span>

            {% endfor %}

          </div>

          {% if project.github and project.github != "" %}

            <a class="coding-link"
               href="{{ project.github | escape }}"
               target="_blank"
               rel="noopener noreferrer">
              <i class="fab fa-github"></i> GitHub
            </a>

          {% endif %}

          {% if project.notebook and project.notebook != "" %}

            <a class="coding-link"
               href="{{ project.notebook | escape }}"
               target="_blank"
               rel="noopener noreferrer">
              📓 Notebook
            </a>

          {% endif %}

          {% if project.notes and project.notes != "" %}

            <a class="coding-link"
               href="{{ project.notes | escape }}"
               target="_blank"
               rel="noopener noreferrer">
              📝 Notes
            </a>

          {% endif %}

        </div>

      {% endfor %}

    </details>

  {% endfor %}

</details>

<script src="{{ '/assets/js/competitive.js' | relative_url }}"></script>
