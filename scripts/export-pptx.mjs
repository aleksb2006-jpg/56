import pptxgen from 'pptxgenjs'

const pptx = new pptxgen()
pptx.layout = 'LAYOUT_WIDE'
pptx.author = 'Presentation Design Studio'
pptx.subject = 'Starter presentation'
pptx.title = 'Presentation Design Studio'
pptx.company = 'Presentation Design Studio'
pptx.lang = 'ru-RU'
pptx.theme = {
  headFontFace: 'Aptos Display',
  bodyFontFace: 'Aptos',
  lang: 'ru-RU',
}

const title = pptx.addSlide()
title.background = { color: 'F4F3EF' }
title.addText('Большая идея начинается', {
  x: 0.75, y: 1.65, w: 10.8, h: 0.7,
  fontFace: 'Aptos Display', fontSize: 34, bold: true,
  color: '17233C', margin: 0,
})
title.addText('с ясного тезиса.', {
  x: 0.75, y: 2.4, w: 10.8, h: 0.85,
  fontFace: 'Georgia', fontSize: 38, italic: true,
  color: '702B43', margin: 0,
})
title.addText('Чистая типографика. Сильная композиция. Одна мысль на слайд.', {
  x: 0.78, y: 3.55, w: 8.7, h: 0.45,
  fontSize: 16, color: '646873', margin: 0,
})
title.addShape(pptx.ShapeType.rect, {
  x: 0.78, y: 5.5, w: 1.35, h: 0.08,
  line: { color: '702B43', transparency: 100 },
  fill: { color: '702B43' },
})

const structure = pptx.addSlide()
structure.background = { color: 'FFFFFF' }
structure.addText('Структура сильного рассказа', {
  x: 0.7, y: 0.55, w: 11.6, h: 0.55,
  fontFace: 'Aptos Display', fontSize: 26, bold: true,
  color: '17233C', margin: 0,
})
const blocks = [
  ['01', 'Контекст', 'Что происходит?'],
  ['02', 'Проблема', 'Что мешает?'],
  ['03', 'Решение', 'Что предлагаем?'],
  ['04', 'Доказательство', 'Почему это сработает?'],
]
blocks.forEach(([number, heading, detail], index) => {
  const x = 0.72 + (index % 2) * 5.95
  const y = 1.65 + Math.floor(index / 2) * 2
  structure.addShape(pptx.ShapeType.roundRect, {
    x, y, w: 5.45, h: 1.55, rectRadius: 0.12,
    line: { color: 'E7E5DF', width: 1 },
    fill: { color: 'F8F7F4' },
  })
  structure.addText(number, {
    x: x + 0.22, y: y + 0.2, w: 0.55, h: 0.3,
    fontSize: 11, bold: true, color: '702B43', margin: 0,
  })
  structure.addText(heading, {
    x: x + 0.22, y: y + 0.57, w: 4.9, h: 0.35,
    fontSize: 19, bold: true, color: '17233C', margin: 0,
  })
  structure.addText(detail, {
    x: x + 0.22, y: y + 1.04, w: 4.9, h: 0.25,
    fontSize: 11, color: '777B83', margin: 0,
  })
})

await pptx.writeFile({ fileName: 'presentation-studio-starter.pptx' })
console.log('Created presentation-studio-starter.pptx')
