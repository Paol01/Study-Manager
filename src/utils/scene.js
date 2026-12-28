// Ponte fra le pagine e la città 3D (modules/city): ogni volta che si ridisegna, la pagina consegna i
// dati che ha già caricato. Così la scena non fa letture sue e segue le modifiche, ad esempio una spunta.
// Senza lo stile «Città» nessuno ascolta e non succede niente.
let last = null
let listener = null

export function sceneData(page, data) {
  last = { page, data }
  listener?.(last)
}

// Un ascoltatore alla volta: chi si collega dopo riceve subito gli ultimi dati consegnati
export function onSceneData(fn) {
  listener = fn
  if (fn && last) fn(last)
}
