<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Layers3,
  Palette,
  Presentation,
  Shapes,
  Sparkles,
} from '@lucide/vue'

type Theme = {
  id: string
  name: string
  note: string
  colors: string[]
  className: string
}

const themes: Theme[] = [
  {
    id: 'editorial',
    name: 'Editorial Light',
    note: 'Светлый, журнальный, выразительный',
    colors: ['#F4F3EF', '#17233C', '#702B43', '#A9C7E8'],
    className: 'editorial',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    note: 'Тёмный фон и точные акценты',
    colors: ['#10151F', '#F6F4EF', '#7C9BFF', '#D6B6A1'],
    className: 'midnight',
  },
  {
    id: 'neon',
    name: 'Neon Studio',
    note: 'Контрастный графичный стиль',
    colors: ['#101010', '#FFFFFF', '#B7FF00', '#777777'],
    className: 'neon',
  },
  {
    id: 'ocean',
    name: 'Ocean Editorial',
    note: 'Океанический голубой, молочный, акварельный',
    colors: ['#9EAFBD', '#F8F5EE', '#4F6F91', '#274961'],
    className: 'ocean',
  },
]

const selectedTheme = ref('editorial')
const activeTheme = computed(
  () => themes.find((theme) => theme.id === selectedTheme.value) ?? themes[0]!,
)
const copied = ref(false)

async function copyPalette() {
  const palette = activeTheme.value.colors.join(', ')
  try {
    await navigator.clipboard.writeText(palette)
    copied.value = true
    window.setTimeout(() => (copied.value = false), 1600)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <main class="shell">
    <aside class="sidebar">
      <a class="brand" href="/" aria-label="Presentation Design Studio">
        <span class="brand-mark"><Layers3 :size="19" /></span>
        <span>STUDIO<span class="brand-dot">.</span></span>
      </a>

      <div class="side-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
      <a class="nav-item active" href="#overview"><Presentation :size="17" /> Презентации</a>
      <a class="nav-item" href="#themes"><Palette :size="17" /> Дизайн-система</a>
      <a class="nav-item" href="#tools"><Shapes :size="17" /> Инструменты</a>
      <a class="nav-item" href="#ai-tools"><Sparkles :size="17" /> AI-генераторы</a>
      <a class="nav-item" href="#start"><BookOpen :size="17" /> Как запустить</a>

      <div class="side-bottom">
        <span class="status-dot"></span>
        <span>Проект готов к настройке</span>
      </div>
    </aside>

    <section class="content">
      <header class="topbar">
        <div class="crumb">Рабочее пространство <span>/</span> Главная</div>
        <div class="top-right"><span class="online-dot"></span> PRESENTATION LAB</div>
      </header>

      <section id="overview" class="intro">
        <div class="eyebrow"><Sparkles :size="14" /> PRESENTATION DESIGN WORKSPACE</div>
        <h1>Идеи заслуживают<br /><em>сильной подачи.</em></h1>
        <p>
          Создавай презентации с характером: продуманная сетка, выразительная типографика,
          точные цвета и визуальные истории. Здесь собраны инструменты для полного цикла работы.
        </p>
        <div class="intro-actions">
          <a class="primary-link" href="#tools">Изучить инструменты <ArrowUpRight :size="15" /></a>
          <a class="secondary-link" href="#themes">Выбрать стиль</a>
          <a class="secondary-link" href="https://github.com/aleksb2006-jpg/56/blob/main/slides/ocean.md" target="_blank" rel="noreferrer">Открыть пример Ocean Editorial ↗</a>
        </div>
      </section>

      <section id="tools">
        <div class="section-head">
          <div><div class="section-kicker">01 / YOUR TOOLKIT</div><h2>Инструменты студии</h2></div>
          <span class="small-note">Каждый отвечает за свою часть работы</span>
        </div>

        <div class="tool-grid">
          <article class="tool-card featured">
            <div class="tool-icon"><Presentation :size="20" /></div>
            <div class="tool-copy"><h3>Slidev</h3><p>Авторинг, показ и экспорт презентаций на Markdown и Vue.</p></div>
            <span class="tool-tag">AUTHORING</span>
          </article>
          <article class="tool-card">
            <div class="tool-icon"><Layers3 :size="20" /></div>
            <div class="tool-copy"><h3>Reveal.js</h3><p>Интерактивные веб-слайды, переходы и презентации в браузере.</p></div>
            <span class="tool-tag">WEB</span>
          </article>
          <article class="tool-card">
            <div class="tool-icon"><ArrowUpRight :size="20" /></div>
            <div class="tool-copy"><h3>PptxGenJS</h3><p>Программная сборка редактируемых файлов PowerPoint.</p></div>
            <span class="tool-tag">EXPORT</span>
          </article>
          <article class="tool-card">
            <div class="tool-icon"><Shapes :size="20" /></div>
            <div class="tool-copy"><h3>Lucide + Iconify</h3><p>Иконки для интерфейсов, схем, карточек и слайдов.</p></div>
            <span class="tool-tag">ASSETS</span>
          </article>
          <article class="tool-card">
            <div class="tool-icon"><BookOpen :size="20" /></div>
            <div class="tool-copy"><h3>Marp</h3><p>Быстрые слайды из Markdown с конвертацией в HTML и другие форматы.</p></div>
            <span class="tool-tag">MARKDOWN</span>
          </article>
          <article class="tool-card">
            <div class="tool-icon"><Layers3 :size="20" /></div>
            <div class="tool-copy"><h3>impress.js</h3><p>Пространственные презентации с CSS-трансформациями.</p></div>
            <span class="tool-tag">MOTION</span>
          </article>
        </div>
      </section>

      <section id="themes" class="themes-section">
        <div class="section-head">
          <div><div class="section-kicker">02 / ART DIRECTION</div><h2>Выбери визуальное направление</h2></div>
          <span class="small-note">Цветовая система настраивается для каждой работы</span>
        </div>

        <div class="theme-grid">
          <button
            v-for="theme in themes"
            :key="theme.id"
            class="theme-card"
            :class="{ chosen: selectedTheme === theme.id }"
            :aria-pressed="selectedTheme === theme.id"
            @click="selectedTheme = theme.id"
          >
            <div class="theme-preview" :class="theme.className">
              <div class="preview-top"><span></span><span></span><span></span></div>
              <div class="preview-content">
                <div class="preview-line"></div>
                <div class="preview-title"></div>
                <div class="preview-blocks"><i></i><i></i><i></i></div>
              </div>
            </div>
            <div class="theme-info">
              <div><h3>{{ theme.name }}</h3><p>{{ theme.note }}</p></div>
              <span v-if="selectedTheme === theme.id" class="selected-mark"><Check :size="12" /></span>
            </div>
            <div class="swatches">
              <i v-for="color in theme.colors" :key="color" :style="{ background: color }"></i>
            </div>
          </button>
        </div>

        <section class="palette-panel">
          <div>
            <div class="section-kicker">ACTIVE PALETTE</div>
            <h3>{{ activeTheme.name }}</h3>
            <p>Цветовая основа выбранного направления.</p>
          </div>
          <div class="palette-right">
            <div class="palette-chips">
              <span v-for="color in activeTheme.colors" :key="color">
                <i :style="{ background: color }"></i>{{ color }}
              </span>
            </div>
            <button class="copy-button" @click="copyPalette">
              {{ copied ? 'Скопировано ✓' : 'Копировать цвета' }}
            </button>
          </div>
        </section>
      </section>

      <section id="ai-tools" class="ai-section">
        <div class="section-head"><div><div class="section-kicker">03 / AI GENERATORS</div><h2>Дополнительные AI-инструменты</h2></div><span class="small-note">Запускаются отдельно от студии</span></div>
        <div class="tool-grid">
          <a class="tool-card external-card" href="https://github.com/presenton/presenton" target="_blank" rel="noreferrer">
            <div class="tool-icon"><Sparkles :size="20" /></div>
            <div class="tool-copy"><h3>Presenton</h3><p>Самостоятельный AI-генератор презентаций с Docker-запуском и экспортом PPTX.</p></div>
            <span class="tool-tag">DOCKER ↗</span>
          </a>
          <a class="tool-card external-card" href="https://github.com/xingjunm/autoppt" target="_blank" rel="noreferrer">
            <div class="tool-icon"><BookOpen :size="20" /></div>
            <div class="tool-copy"><h3>AutoPPT</h3><p>Навык для AI-агента, который собирает интерактивные HTML-учебные материалы.</p></div>
            <span class="tool-tag">CODEX SKILL ↗</span>
          </a>
        </div>
      </section>

      <section id="start" class="start-panel">
        <div class="start-mark"><Sparkles :size="18" /></div>
        <div>
          <div class="section-kicker">04 / GET STARTED</div>
          <h2>Запуск на своём компьютере</h2>
          <p>Установи Node.js 22.22 или новее, затем выполни команды в папке проекта.</p>
          <code>npm install <span>→</span> npm run dev</code>
        </div>
      </section>

      <footer>
        <span>Presentation Design Studio</span>
        <span>Визуальная система для сильных презентаций · v1.0</span>
      </footer>
    </section>
  </main>
</template>

<style>
.shell{min-height:100vh;display:grid;grid-template-columns:244px 1fr;background:var(--canvas)}
.sidebar{position:sticky;top:0;height:100vh;padding:30px 19px 22px 24px;background:#fbfaf7;border-right:1px solid var(--line);display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:11px;text-decoration:none;font:800 14px Manrope,sans-serif;letter-spacing:2px}.brand-mark{width:34px;height:34px;background:var(--navy);color:white;border-radius:11px;display:grid;place-items:center}.brand-dot{color:var(--burgundy)}
.side-label,.section-kicker{font:700 10px Manrope,sans-serif;letter-spacing:1.55px;color:#96969a}.side-label{margin:57px 0 14px 9px}.nav-item{height:44px;padding:0 12px;display:flex;align-items:center;gap:11px;text-decoration:none;color:#747780;font-size:13px;border-radius:11px;margin:2px 0}.nav-item.active{color:var(--navy);background:#eaeef3;font-weight:700}.side-bottom{margin-top:auto;display:flex;align-items:center;gap:9px;color:#85878b;font-size:11px;padding:12px 5px}.status-dot,.online-dot{width:7px;height:7px;background:#77b68a;border-radius:50%}
.content{padding:0 5.2%;max-width:1450px;width:100%;margin:0 auto}.topbar{height:73px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;color:#85878c;font-size:11px}.crumb span{padding:0 9px;color:#c0bdb7}.top-right{display:flex;align-items:center;gap:8px;font-size:9px;font-weight:700;letter-spacing:1.1px}.intro{padding:64px 0 50px;max-width:720px}.eyebrow{display:flex;align-items:center;gap:8px;color:var(--burgundy);font:700 10px Manrope,sans-serif;letter-spacing:1.6px}.intro h1{font:700 clamp(42px,5vw,68px)/1.07 Manrope,sans-serif;letter-spacing:-3.8px;margin:21px 0 18px;color:var(--navy)}.intro h1 em{font-family:Georgia,serif;color:var(--burgundy);font-weight:400}.intro p{max-width:600px;color:#747780;font-size:14px;line-height:1.8;margin:0}.intro-actions{display:flex;align-items:center;gap:20px;margin-top:24px}.primary-link{display:inline-flex;align-items:center;gap:9px;padding:11px 15px;border-radius:9px;background:var(--navy);color:#fff;text-decoration:none;font-size:11px;font-weight:700}.secondary-link{font-size:11px;color:#6e7179;text-decoration:none}
.section-head{display:flex;justify-content:space-between;align-items:end;margin:0 0 17px}.section-head h2{font:700 22px Manrope,sans-serif;letter-spacing:-.7px;margin:7px 0 0;color:#242832}.small-note{font-size:10px;color:#92939a;padding-bottom:4px}.tool-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}.tool-card{position:relative;min-height:112px;background:rgba(255,255,255,.77);border:1px solid #e8e6e0;border-radius:16px;padding:19px;display:flex;gap:14px;align-items:flex-start}.tool-card.featured{background:#fff;border-color:#d9dfe8}.external-card{color:inherit;text-decoration:none;transition:transform .18s,border-color .18s}.external-card:hover{transform:translateY(-2px);border-color:#b9c5d7}.ai-section{margin-top:42px}.tool-icon{width:39px;height:39px;border-radius:12px;display:grid;place-items:center;background:#edf0f4;color:var(--navy);flex:none}.tool-copy h3{margin:1px 0 6px;font:700 14px Manrope,sans-serif}.tool-copy p{margin:0;max-width:280px;color:#81838a;font-size:11px;line-height:1.6}.tool-tag{margin-left:auto;color:#a1a1a4;font:700 8px Manrope,sans-serif;letter-spacing:1px}
.themes-section{margin-top:48px}.theme-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.theme-card{text-align:left;padding:9px;border:1px solid #e5e2dc;border-radius:16px;background:#fff;cursor:pointer;min-width:0;transition:border-color .18s,box-shadow .18s}.theme-card.chosen{border-color:var(--navy);box-shadow:0 0 0 1px var(--navy)}.theme-preview{height:119px;border-radius:10px;padding:10px;overflow:hidden}.editorial{background:#f0eee8}.midnight{background:#151c2a}.neon{background:#111}.preview-top{display:flex;gap:4px}.preview-top span{width:5px;height:5px;background:#b9b8b2;border-radius:50%}.midnight .preview-top span{background:#69748b}.neon .preview-top span{background:#b7ff00}.preview-content{padding:16px 13px}.preview-line{width:28%;height:4px;background:#a7b9d1;border-radius:5px;margin-bottom:8px}.preview-title{height:13px;width:68%;background:#17233c;border-radius:3px}.preview-blocks{display:flex;gap:5px;margin-top:12px}.preview-blocks i{display:block;width:28%;height:24px;border-radius:4px;background:#d8dfe8}.editorial .preview-blocks i:nth-child(2){background:#702b43}.midnight .preview-title{background:#f5f2eb}.midnight .preview-blocks i{background:#34425d}.midnight .preview-blocks i:nth-child(2){background:#7c9bff}.neon .preview-line,.neon .preview-blocks i:nth-child(2){background:#b7ff00}.neon .preview-title{background:white}.neon .preview-blocks i{background:#343434}.ocean{background:#9eafbd}.ocean .preview-line{background:#9bbbd3}.ocean .preview-title{background:#4f6f91}.ocean .preview-blocks i{background:#dce7eb}.ocean .preview-blocks i:nth-child(2){background:#274961}.theme-info{display:flex;justify-content:space-between;align-items:start;padding:12px 5px 8px}.theme-info h3{font:700 12px Manrope,sans-serif;margin:0 0 4px}.theme-info p{font-size:9px;color:#92939a;margin:0}.selected-mark{width:19px;height:19px;display:grid;place-items:center;background:var(--navy);color:white;border-radius:50%;font-size:11px}.swatches{display:flex;gap:5px;padding:0 5px 4px}.swatches i{width:17px;height:17px;border-radius:5px;border:1px solid rgba(0,0,0,.06)}
.palette-panel{margin-top:18px;border:1px solid var(--line);border-radius:16px;padding:19px 21px;background:rgba(255,255,255,.55);display:flex;justify-content:space-between;align-items:center;gap:20px}.palette-panel h3{font:700 14px Manrope,sans-serif;margin:6px 0 3px}.palette-panel p{font-size:10px;color:#909199;margin:0}.palette-right{display:flex;align-items:center;gap:18px}.palette-chips{display:flex;gap:12px}.palette-chips span{font:10px ui-monospace,monospace;color:#777;display:flex;align-items:center;gap:5px}.palette-chips i{width:14px;height:14px;border:1px solid #ddd;border-radius:50%}.copy-button{border:1px solid #dedbd4;background:#fff;border-radius:8px;padding:9px 12px;font-size:10px;cursor:pointer;white-space:nowrap}
.start-panel{margin-top:20px;padding:20px;border:1px solid #e6e3dc;border-radius:16px;background:#fff;display:flex;gap:15px;align-items:flex-start}.start-mark{width:38px;height:38px;display:grid;place-items:center;border-radius:11px;background:#f0edf0;color:var(--burgundy);flex:none}.start-panel h2{font:700 15px Manrope,sans-serif;margin:6px 0}.start-panel p{margin:0 0 11px;color:#85878c;font-size:11px}.start-panel code{display:inline-block;background:#f3f2ee;color:#31343c;padding:8px 10px;border-radius:7px;font-size:11px}.start-panel code span{color:var(--burgundy);padding:0 4px}
footer{display:flex;justify-content:space-between;padding:27px 0 30px;color:#a1a0a0;font-size:9px}
@media(max-width:900px){.shell{grid-template-columns:1fr}.sidebar{position:static;height:auto;padding:15px 20px}.side-label,.nav-item,.side-bottom{display:none}.content{padding:0 22px}.intro{padding:48px 0 40px}}@media(max-width:620px){.tool-grid,.theme-grid{grid-template-columns:1fr}.section-head{align-items:start;gap:12px;flex-direction:column}.palette-panel,.palette-right{align-items:flex-start;flex-direction:column}.palette-chips{flex-wrap:wrap}.intro h1{letter-spacing:-2px}.top-right{display:none}footer{gap:10px;flex-direction:column}}
</style>
