// Arquivo: src/components/CardNews.js

class CardNews extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.shadowRoot.appendChild(this.build());
        this.shadowRoot.appendChild(this.styles());
    }

    build() {
        const componentRoot = document.createElement("div");
        componentRoot.setAttribute("class", "card");

        const cardLeft = document.createElement("div");
        cardLeft.setAttribute("class", "card-left");

        const span = document.createElement("span");
        span.textContent = this.getAttribute("setor") || "Setor não informado";

        const h1 = document.createElement("h1");
        h1.textContent = this.getAttribute("titulo") || "Título da Vaga não informado";

        const p = document.createElement("p");
        p.textContent = this.getAttribute("descricao") || "Descrição da vaga não informada";

        const anunciante = document.createElement("div");
        anunciante.setAttribute("class", "anunciante");

        const imgAnunciante = document.createElement("img");
        imgAnunciante.src = this.getAttribute("foto-anunciante") || "https://via.placeholder.com/20";
        imgAnunciante.alt = "Foto do Anunciante";

        const nomeAnunciante = document.createElement("span");
        nomeAnunciante.textContent = " | Postado por: " + (this.getAttribute("nome-anunciante") || "Anunciante Desconhecido");

        anunciante.appendChild(imgAnunciante);
        anunciante.appendChild(nomeAnunciante);

        // --- Botão Editar ---
        const editButton = document.createElement("button");
        editButton.setAttribute("class", "edit-button");
        editButton.textContent = "Editar";

        editButton.addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent("edit-job", {
                detail: { id: this.getAttribute("id") },
                bubbles: true,
                composed: true
            }));
        });

        // --- Botão Deletar ---
        const deleteButton = document.createElement("button");
        deleteButton.setAttribute("class", "delete-button");
        deleteButton.textContent = "Excluir";

        deleteButton.addEventListener("click", () => {
            const confirmar = confirm("Tem certeza que deseja excluir esta vaga?");
            if (confirmar) {
                this.dispatchEvent(new CustomEvent("delete-job", {
                    detail: { id: this.getAttribute("id") },
                    bubbles: true,
                    composed: true
                }));
            }
        });

        cardLeft.appendChild(span);
        cardLeft.appendChild(h1);
        cardLeft.appendChild(p);
        cardLeft.appendChild(anunciante);
        cardLeft.appendChild(editButton);
        cardLeft.appendChild(deleteButton); // ⬅️ novo botão

        const cardRight = document.createElement("div");
        cardRight.setAttribute("class", "card-right");

        const imgEmpresa = document.createElement("img");
        imgEmpresa.src = this.getAttribute("imagem-empresa") || "https://via.placeholder.com/180";
        imgEmpresa.alt = "Imagem da Empresa";

        cardRight.appendChild(imgEmpresa);

        componentRoot.appendChild(cardLeft);
        componentRoot.appendChild(cardRight);

        return componentRoot;
    }

    styles() {
        const style = document.createElement("style");
        style.textContent = `
            .card {
                background-color: white;
                box-shadow: 10px 10px 5px rgba(0, 0, 0, 0.3);
                width: 750px;
                display: flex;
                flex-direction: row;
                border: 1px solid gray;
                margin-bottom: 8px;
                border-radius: 6px;
            }
            .card-left {
                display: flex;
                flex-direction: column;
                padding: 10px;
                flex-grow: 1;
            }
            .card-right img {
                width: 180px;
                height: 180px;
                object-fit: cover;
                margin: 30px;
                border-radius: 8px;
            }
            .edit-button, .delete-button {
                border: none;
                color: white;
                padding: 6px 10px;
                cursor: pointer;
                font-size: 12px;
                margin-top: 8px;
                width: 80px;
                border-radius: 4px;
                transition: 0.2s;
            }
            .edit-button {
                background-color: #f0ad4e;
            }
            .edit-button:hover {
                background-color: #ec971f;
            }
            .delete-button {
                background-color: #d9534f;
            }
            .delete-button:hover {
                background-color: #c9302c;
            }
        `;
        return style;
    }
}

customElements.define("card-news", CardNews);
