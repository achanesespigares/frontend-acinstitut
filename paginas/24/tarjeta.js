var e=[{nombre:`Finales`,libres:3},{nombre:`Rápidas`,libres:2},{nombre:`Aperturas`,libres:1}];function t(e,t){let n=document.createElement(`article`);return n.className=`clase`,n.innerHTML=`
    <h2></h2>
    <p>Quedan <b></b></p>
    <label>Tu nombre <input></label>
    <button>Apuntarme</button>`,n.querySelector(`h2`).textContent=e.nombre,n.querySelector(`b`).textContent=e.libres,n.querySelector(`button`).disabled=e.libres===0,n.querySelector(`button`).addEventListener(`click`,()=>t(e,n)),n}export{e as n,t};