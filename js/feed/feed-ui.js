import { posts } from "./data.js"

const feedEl = document.querySelector('#posts-feed')

/* ==========================================================================
   Create post card
   ========================================================================== */

function createPostCard(post) {
  const article = document.createElement('article')
  article.className = 'w-300 rounded-lg border-2 border-gray-400 p-6 pr-18'

  const title = document.createElement('h3')
  title.className = 'twc-text-h3'
  title.textContent = post.title

  const subtitle = document.createElement('p')
  subtitle.className = 'pt-2 twc-text-lead'
  subtitle.textContent = post.subtitle

  const desc = document.createElement('p')
  desc.className = 'pt-2'
  desc.textContent = post.description

  const date = document.createElement('p')
  date.className = 'pt-3 mt-4 border-t border-gray-400'
  date.textContent = post.date

  const tags = document.createElement('p')
  tags.className = 'pt-1 text-sm italic'
  tags.textContent = post.tags

  article.append(title, subtitle, desc, date, tags)
  return article
}

function initFeed(list = posts) {
  feedEl.textContent = ''
  const fragment = document.createDocumentFragment()
  list.forEach((plugin) => fragment.appendChild(createPostCard(plugin)))
  feedEl.appendChild(fragment)
}

/* ==========================================================================
   Activate scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initFeed()
})
