let listaItens = [];

const form = document.getElementById("form-itens");
const itensInput = document.getElementById("receber-item");
const ulItens = document.getElementById("lista-de-itens");
const ulItensComprados = document.getElementById("itens-comprados");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  salvarItem();
  mostrarItens();
  itensInput.focus();
});

function salvarItem() {
  const comprasItem = itensInput.value;
  const checkDuplicado = listaItens.some(
    (elemento) => elemento.valor.toUpperCase() === comprasItem.toUpperCase(),
  );

  if (checkDuplicado) {
    alert("Item já existe");
  } else {
    listaItens.push({
      valor: comprasItem,
      check: false,
    });
  }

  itensInput.value = "";
}

function mostrarItens() {
  ulItens.innerHTML = "";
  ulItensComprados.innerHTML = "";
  listaItens.forEach((elemento, index) => {
    if (elemento.check) {
      ulItensComprados.innerHTML += ` <li class="item-compra is-flex is-justify-content-space-between" data-value="${index}">
        <div>
            <input type="checkbox" checked class="is-clickable" />  
            <span class="itens-comprados is-size-5">${elemento.valor}</span>
        </div>
        <div>
            <i class="fa-solid fa-trash is-clickable deletar"></i>
        </div>
    </li>

        `;
    } else {
      ulItens.innerHTML += `<li class="item-compra is-flex is-justify-content-space-between" data-value="${index}">
        <div>
            <input type="checkbox" class="is-clickable" />
            <input type="text" class="is-size-5" value="${elemento.valor}"></input>
        </div>
        <div>
            <i class="fa-solid fa-trash is-clickable deletar"></i>
        </div>
    </li>`;
    }
  });

  const inputsCheck = document.querySelectorAll('input[type = "checkbox"]');

  inputsCheck.forEach((i) => {
    i.addEventListener("click", (evento) => {
      const valorDoIndex =
        evento.target.parentElement.parentElement.getAttribute("data-value");
      listaItens[valorDoIndex].check = evento.target.checked;
      mostrarItens();
    });
  });

  const deletarObjetos = document.querySelectorAll(".deletar");
  deletarObjetos.forEach((i) => {
    i.addEventListener("click", (evento) => {
      const valorDoIndex =
        evento.target.parentElement.parentElement.getAttribute("data-value");
      listaItens.splice(valorDoIndex, 1);
      mostrarItens();
    });
  });
}
