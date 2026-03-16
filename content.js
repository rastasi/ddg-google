function waitForSearchBox(callback){
  const box = document.querySelector('input[name="q"]')
  if(box) return callback(box)
  setTimeout(()=>waitForSearchBox(callback), 200)
}

waitForSearchBox(box=>{
  const btn = document.createElement("button")
  btn.textContent="G"
  btn.style.marginLeft="6px"
  btn.style.padding="4px 8px"
  btn.style.fontWeight="bold"
  btn.style.cursor="pointer"

  function go(){
    const q=box.value.trim()
    if(!q) return
    window.open("https://www.google.com/search?q="+encodeURIComponent(q),"_blank")
  }

  btn.onclick=go
  box.parentElement.appendChild(btn)

  document.addEventListener("keydown",e=>{
    if(e.ctrlKey && e.key==="g"){
      e.preventDefault()
      go()
    }
  })
})
