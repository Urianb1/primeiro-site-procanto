let alunos = JSON.parse(localStorage.getItem("alunos")) || [];
let TOTAL_AULAS = 0;

/* CALENDÁRIO */

function contarSabados(mes, ano){

let data = new Date(ano, mes, 1);
let sabados = 0;

while(data.getMonth() === mes){

if(data.getDay() === 6){
sabados++;
}

data.setDate(data.getDate()+1);
}

return sabados;
}

function gerarSabadosVisuais(mes, ano){

const container =
document.getElementById("sabadosContainer");

container.innerHTML="";

let data = new Date(ano, mes, 1);
const hoje = new Date();

while(data.getMonth() === mes){

if(data.getDay() === 6){

const div=document.createElement("div");
div.classList.add("sabado");

let status="futuro";

if(data.toDateString()===hoje.toDateString()){
status="ativo";
}
else if(data<hoje){
status="passado";
}

div.classList.add(status);

const dia=data.getDate().toString().padStart(2,"0");
const mesNum=(mes+1).toString().padStart(2,"0");

div.innerHTML=`
<span>${dia}/${mesNum}</span>
<small>Sáb</small>
`;

container.appendChild(div);
}

data.setDate(data.getDate()+1);
}
}

function configurarCalendario(){

const mes=parseInt(document.getElementById("mes").value);
const ano=parseInt(document.getElementById("ano").value);

TOTAL_AULAS=contarSabados(mes,ano);

document.getElementById("totalAulas").innerText=TOTAL_AULAS;

gerarSabadosVisuais(mes,ano);

atualizarTabela();
}

/* ALUNOS */

function adicionarAluno(){

const nome=document.getElementById("nomeAluno").value;

if(nome===""){
alert("Digite o nome do aluno");
return;
}

alunos.push({nome:nome,faltas:0});

document.getElementById("nomeAluno").value="";
atualizarTabela();
}

function removerAluno(index){
alunos.splice(index,1);
atualizarTabela();
}

function adicionarFalta(index){

if(alunos[index].faltas>=2){
if(!confirm("Essa falta reprovará o aluno. Continuar?"))
return;
}

alunos[index].faltas++;
atualizarTabela();
}

/* REGRAS */

function calcularStatus(faltas){
if(faltas>=3) return "Reprovado";
if(faltas===0) return "Aluno Exemplar";
return "Aprovado";
}

function calcularFrequencia(faltas){

if(TOTAL_AULAS===0) return "0%";

let freq=((TOTAL_AULAS-faltas)/TOTAL_AULAS)*100;
return freq.toFixed(0)+"%";
}

/* TABELA */

function atualizarTabela(){

const tabela=document.getElementById("listaAlunos");
tabela.innerHTML="";

let exemplares=0;
let aprovados=0;
let reprovados=0;

if(alunos.length===0){
tabela.innerHTML=
"<tr><td colspan='5'>Nenhum aluno cadastrado</td></tr>";
}

alunos.forEach((aluno,index)=>{

const status=calcularStatus(aluno.faltas);

if(status==="Aluno Exemplar") exemplares++;
else if(status==="Aprovado") aprovados++;
else reprovados++;

tabela.innerHTML+=`
<tr>
<td>${aluno.nome}</td>
<td>${aluno.faltas}</td>
<td>${calcularFrequencia(aluno.faltas)}</td>
<td class="${status.replace(' ','').toLowerCase()}">${status}</td>
<td>
<button onclick="adicionarFalta(${index})">+ Falta</button>
<button onclick="removerAluno(${index})">Remover</button>
</td>
</tr>
`;
});

document.getElementById("total").innerText=alunos.length;
document.getElementById("exemplares").innerText=exemplares;
document.getElementById("aprovados").innerText=aprovados;
document.getElementById("reprovados").innerText=reprovados;

localStorage.setItem("alunos",JSON.stringify(alunos));
}

/* INICIAR */

configurarCalendario();
atualizarTabela();