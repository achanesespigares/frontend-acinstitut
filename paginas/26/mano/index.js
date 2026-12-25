var e=[{nombre:`Finales`,libres:3},{nombre:`Rápidas`,libres:2},{nombre:`Aperturas`,libres:1}],t=e.map(e=>function(e,t){let n=document.createElement(`article`);return n.className=`clase`,n.innerHTML=`
    <h2></h2>
    <p>Quedan <b></b></p>
    <label>Tu nombre <input></label>
    <button>Apuntarme</button>`,n.querySelector(`h2`).textContent=e.nombre,n.querySelector(`b`).textContent=e.libres,n.querySelector(`button`).disabled=e.libres===0,n.querySelector(`button`).addEventListener(`click`,()=>t(e,n)),n}(e,r));function n(){document.querySelector(`#total`).textContent=e.reduce((e,t)=>e+t.libres,0),e.forEach((e,n)=>{t[n].querySelector(`b`).textContent=e.libres,t[n].querySelector(`button`).disabled=e.libres===0})}function r(e){--e.libres,n()}document.querySelector(`#lista`).append(...t),n();