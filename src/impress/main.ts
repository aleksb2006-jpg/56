import 'impress.js'
import './impress.css'

declare global {
  interface Window {
    impress: () => { init: () => void }
  }
}

window.impress().init()
