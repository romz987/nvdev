import { plugins, CATEGORIES } from './data.js'

const filterEl = document.querySelector('#category-filter')
const catalogEl = document.querySelector('#catalog')
const searchEl = document.querySelector('#search-input')

/* ==========================================================================
   Plugin list filters
   ========================================================================== */

function renderFilter() {
  if (!filterEl) return
  filterEl.textContent = ''

  CATEGORIES.forEach(({ value, label }) => {
    const option = document.createElement('option')
    option.value = value
    option.textContent = label
    filterEl.appendChild(option)
  })
}

function getFilteredPlugins() {
  const category = filterEl ? filterEl.value : 'all'
  const query = searchEl ? searchEl.value.trim().toLowerCase() : ''

  return plugins.filter((plugin) => {
    const byCategory = category === 'all' || plugin.category === category

    const bySearch =
      !query ||
      plugin.name.toLowerCase().includes(query) ||
      plugin.description.toLowerCase().includes(query) ||
      plugin.tags.some((tag) => tag.toLowerCase().includes(query))

    return byCategory && bySearch
  })
}

function updateCatalog() {
  renderCatalog(getFilteredPlugins())
}

function initCatalog() {
  if (catalogEl) {
    renderFilter()
    if (filterEl) filterEl.addEventListener('change', updateCatalog)
    if (searchEl) searchEl.addEventListener('input', updateCatalog)
    updateCatalog()
  }
}

/* ==========================================================================
   Create elements
   ========================================================================== */

function createPluginCard(plugin) {
  const article = document.createElement('article')
  article.className = 'border-2 border-gray-200 w-[98%] p-6 shadow'

  const name = document.createElement('h3')
  name.className = 'text-3xl cursor-pointer'
  name.textContent = plugin.repo
  name.addEventListener('click', () => {
    const modal = createModalWindow(plugin)
    document.body.append(modal)
  })

  const desc = document.createElement('p')
  desc.className = 'pt-2'
  desc.textContent = plugin.description

  const url = document.createElement('p')
  url.className = 'pt-1 text-sm'
  url.textContent = 'url: '

  const link = document.createElement('a')
  link.href = plugin.url
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.textContent = plugin.url.replace(/^https?:\/\//, '')
  url.appendChild(link)

  const category = document.createElement('p')
  category.className = 'pt-1 text-sm'
  category.textContent = `category: ${plugin.category}`

  const tags = document.createElement('p')
  tags.className = 'pt-2 text-sm italic'
  tags.textContent = `tags: ${plugin.tags.join(', ')}`

  article.append(name, desc, url, category, tags)
  return article
}

function renderCatalog(list = plugins) {
  catalogEl.textContent = ''
  const fragment = document.createDocumentFragment()
  list.forEach((plugin) => fragment.appendChild(createPluginCard(plugin)))
  catalogEl.appendChild(fragment)
}

function createModalWindow({ name, url, fullDescription }) {
  const modalBackground = document.createElement('div')
  modalBackground.className =
    'fixed inset-0 z-50 h-full w-full bg-black/80 backdrop-blur-lg p-20 flex justify-center items-center'
  modalBackground.addEventListener('click', (e) => {
    if (e.target === modalBackground) {
      modalBackground.remove()
    }
  })

  const modalWindow = document.createElement('div')
  modalWindow.className =
    'relative border border-white rounded-3xl bg-white w-7xl p-12 flex flex-col items-center gap-2'

  const close = document.createElement('div')
  close.className = 'absolute right-6 top-6 text-2xl px-2 cursor-pointer'
  close.textContent = '\u2718'
  close.addEventListener('click', () => {
    modalBackground.remove()
  })

  const header = document.createElement('h2')
  header.className = 'twc-text-h2'
  header.textContent = name

  const linkWrapper = document.createElement('div')
  linkWrapper.className = 'cursor-pointer bg-gray-400/30 rounded-lg px-8 py-1 text-gray-600'

  const link = document.createElement('a')
  link.href = url
  link.textContent = url.replace(/^https?:\/\//, '')

  const desc = document.createElement('p')
  desc.className = 'twc-text-lead pt-4'
  desc.textContent = fullDescription

  linkWrapper.append(link)
  modalWindow.append(header, linkWrapper, desc, close)
  modalBackground.append(modalWindow)
  return modalBackground
}

/* ==========================================================================
   Activate scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initCatalog()
})
