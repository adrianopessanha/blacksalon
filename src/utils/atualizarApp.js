// O app instalado abre a cópia guardada no aparelho e baixa a versão nova em segundo plano.
// Quando a nova fica pronta: recarrega na hora se ninguém mexeu na tela ainda; se já mexeu, mostra um
// aviso com botão, para não apagar um lançamento que está sendo digitado.
export function manterAppAtualizado() {
    if (!('serviceWorker' in navigator)) return
    const sw = navigator.serviceWorker
    // Primeira visita (sem cópia guardada): a página aberta já é a nova
    const abriuDaCopia = !!sw.controller
    let mexeu = false, avisou = false
    for (const ev of ['pointerdown', 'keydown']) window.addEventListener(ev, () => { mexeu = true }, { capture: true, once: true })

    sw.addEventListener('controllerchange', () => {
        if (!abriuDaCopia || avisou) return
        avisou = true
        if (mexeu) mostrarAviso()
        else window.location.reload()
    })
    // App que fica aberto o dia todo: procura versão nova quando volta para a tela
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') sw.getRegistration().then(r => r?.update()).catch(() => {})
    })
}

function mostrarAviso() {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = 'Versão nova do app. Toque para atualizar'
    b.className = 'fixed bottom-4 left-4 right-4 sm:left-auto z-50 bg-cyan-700 hover:bg-cyan-600 text-white text-sm font-bold px-4 py-3 rounded-xl shadow-lg'
    b.onclick = () => window.location.reload()
    document.body.appendChild(b)
}
