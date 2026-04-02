const api = {
    getDenuncias() {
        return JSON.parse(localStorage.getItem("denuncias")) || [];
    },

    addDenuncia(denuncia) {
        let lista = this.getDenuncias();
        lista.push(denuncia);
        localStorage.setItem("denuncias", JSON.stringify(lista));
    },

    updateDenuncia(index, novaDenuncia) {
        let lista = this.getDenuncias();
        lista[index] = novaDenuncia;
        localStorage.setItem("denuncias", JSON.stringify(lista));
    },

    deleteDenuncia(index) {
        let lista = this.getDenuncias();
        lista.splice(index, 1);
        localStorage.setItem("denuncias", JSON.stringify(lista));
    }
};

// =============================

function mostrarDenuncia() {
    document.getElementById("app").innerHTML = `
        <div class="menu-topo">
            <img src="logo.png.png">
            <button onclick="mostrarLogin()">Login</button>
        </div>

        <div style="display:flex; flex-direction:column; align-items:center;">
            <div class="caixa">

                <h1 style="color:#0077cc;">💧 Denuncie o desperdício</h1>

                <p class="descricao">
                    Informe o local onde está ocorrendo o desperdício de água
                </p>

                <div class="formulario">

                    <div class="linha">
                        <label>Rua:</label>
                        <input type="text" id="rua" class="input-campo">
                        <span class="erro" id="erro-rua"></span>
                    </div>

                    <div class="linha">
                        <label>Bairro:</label>
                        <input type="text" id="bairro" class="input-campo">
                        <span class="erro" id="erro-bairro"></span>
                    </div>

                    <div class="linha">
                        <label>Número:</label>
                        <input type="number" id="numero" class="input-campo">
                        <span></span>
                    </div>

                    <div class="linha">
                        <label>Descrição:</label>
                        <input type="text" id="descricao" class="input-campo">
                        <span></span>
                    </div>

                    <div class="linha">
                        <label>Foto:</label>
                        <input type="file" id="foto" class="input-campo" accept="image/*">
                        <span></span>
                    </div>

                    <div class="linha">
                        <span></span>
                        <img id="preview" style="max-width:150px; display:none; border-radius:10px;">
                        <span></span>
                    </div>

                    <button class="botao" onclick="denunciar()">Fazer denúncia</button>

                </div>

            </div>
        </div>
    `;

    document.getElementById("foto").addEventListener("change", function() {
        let arquivo = this.files[0];
        if (arquivo) {
            let preview = document.getElementById("preview");
            preview.src = URL.createObjectURL(arquivo);
            preview.style.display = "block";
        }
    });
}
function denunciar() {
    let rua = document.getElementById("rua").value.trim();
    let bairro = document.getElementById("bairro").value.trim();
    let numero = document.getElementById("numero").value;
    let descricao = document.getElementById("descricao").value;
    let arquivo = document.getElementById("foto").files[0];

    let erro = false;

    document.getElementById("erro-rua").innerText = "";
    document.getElementById("erro-bairro").innerText = "";

    if (!rua) {
        document.getElementById("erro-rua").innerText = "campo obrigatório";
        erro = true;
    }

    if (!bairro) {
        document.getElementById("erro-bairro").innerText = "campo obrigatório";
        erro = true;
    }

    if (erro) return;

    let reader = new FileReader();

    reader.onload = function() {
        api.addDenuncia({
            rua,
            bairro,
            numero,
            descricao,
            foto: reader.result || null,
            status: "aberto"
        });

        mostrarSucesso();
    };

    if (arquivo) reader.readAsDataURL(arquivo);
    else reader.onload();
}

// =============================

function mostrarSucesso() {
    document.body.innerHTML = `
        <div style="background: linear-gradient(to bottom, lightblue, white); height:100vh; display:flex; justify-content:center; align-items:center;">
            <div style="background:white; padding:40px; border-radius:15px; text-align:center;">
                <h1 style="color:green;">✔ Denúncia enviada!</h1>
                <button class="botao" onclick="location.reload()">Voltar</button>
            </div>
        </div>
    `;
}

// =============================

function mostrarLogin() {
    document.getElementById("app").innerHTML = `
        <div class="menu-topo">
            <img src="logo.png.png">
            <button onclick="mostrarDenuncia()">Voltar</button>
        </div>

        <div class="caixa">
            <h2>Login</h2>
            <input id="usuario" placeholder="Usuário"><br><br>
            <input id="senha" type="password" placeholder="Senha"><br><br>
            <button class="botao" onclick="entrar()">Entrar</button><br><br>
        </div>
    `;
}

function entrar() {
    if (usuario.value === "zoro" && senha.value === "sola") {
        mostrarPainel();
    } else {
        alert("Login inválido");
    }
}

// =============================

function mostrarPainel(filtro = "aberto") {
    document.querySelector(".menu-topo")?.remove();

    let denuncias = api.getDenuncias();

    let abertas = denuncias.filter(d => d.status === "aberto").length;

    document.getElementById("app").innerHTML = `
    <div style="display:flex; width:100%; height:100vh; font-family:Arial;">

        <div style="width:260px; background:#f4f4f4; padding:25px;">
            <img src="logo.png.png" style="width:140px;">
            <p style="font-size:12px;color:#777;">O zoro sola</p>

            <hr>

            <p style="cursor:pointer;font-weight:bold;">Painel</p>
            <p style="cursor:pointer;" onclick="mostrarPainel('aberto')">Denúncias Ativas</p>
            <p style="cursor:pointer;" onclick="mostrarPainel('resolvido')">Resolvidos</p>

            <br><br>
            <button class="botao" onclick="mostrarDenuncia()">Sair</button>
        </div>

        <div style="flex:1; background:#eaeef3; padding:30px; display:flex; flex-direction:column;">

            <div style="background:#2c3e70; color:white; padding:20px; border-radius:10px;">
                <h2 style="margin:0;">Denúncias</h2>
                <span>Painel de Monitoramento</span>
            </div>

            <br>

            <div>
                <h1 style="margin:0;">Painel</h1>
                <p style="color:#666;">Visão geral das denúncias</p>
            </div>

            <br>

            <div style="display:flex; gap:25px; width:100%;">
                <div style="flex:1; background:white; padding:30px; border-radius:12px;">
                    <h3>🚨 Denúncias Abertas</h3>
                    <h1 style="color:red; font-size:40px;">${abertas}</h1>
                </div>
            </div>

            <br>

            <div style="flex:1; background:white; padding:20px; border-radius:12px; overflow:auto;">
                <h2>Lista de denúncias (${filtro})</h2>

                ${denuncias.map((d,i)=>`
                    ${d.status === filtro ? `
                    <div style="border-bottom:1px solid #ddd; padding:15px; text-align:left;">
                        <b>${d.rua}</b> - ${d.bairro}
                        ${d.numero ? `<br>Nº: ${d.numero}` : ""}
                        <br><br>

                        ${d.foto ? `<button onclick="abrirFoto('${d.foto}')">📷 Foto</button>` : ""}
                        ${d.descricao ? `<button onclick="verDescricao(\`${d.descricao}\`)">📝 Descrição</button>` : ""}

                        ${d.status==="aberto" ? `<button onclick="resolver(${i})">Resolver</button>`:""}
                        <button onclick="remover(${i})">Remover</button>
                        <button onclick="verMapa('${d.rua}','${d.bairro}')">Mapa</button>
                    </div>
                    ` : ""}
                `).join("")}
            </div>

            <br>

            <div id="mapa"></div>

        </div>
    </div>
    `;
}

// =============================

function resolver(i){
    let lista = api.getDenuncias();
    lista[i].status = "resolvido";
    api.updateDenuncia(i, lista[i]);
    mostrarPainel();
}

function remover(i){
    api.deleteDenuncia(i);
    mostrarPainel();
}

function verMapa(rua,bairro){
    let cidade = "Nova ipixuna PA";
    let endereco = rua && bairro ? `${rua}, ${bairro}, ${cidade}` : cidade;

    document.getElementById("mapa").innerHTML = `
        <iframe width="100%" height="300"
        style="border:0;border-radius:10px;"
        src="https://www.google.com/maps?q=${encodeURIComponent(endereco)}&output=embed">
        </iframe>
    `;
}

function abrirFoto(src){
    let modal = document.createElement("div");
    modal.className="modal";
    modal.innerHTML=`<span class="fechar" onclick="this.parentElement.remove()">✖</span><img src="${src}">`;
    document.body.appendChild(modal);
}

function verDescricao(texto){
    let modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML = `
        <span class="fechar" onclick="this.parentElement.remove()">✖</span>
        <div style="background:white;padding:20px;border-radius:10px;max-width:400px;">
            <h3>Descrição</h3>
            <p>${texto}</p>
        </div>
    `;
    document.body.appendChild(modal);
}

mostrarDenuncia();