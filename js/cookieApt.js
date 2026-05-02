
function criarCookie(valorCookie){
	
	//Criar objeto Date
	var data = new Date()
	//Setando o tempo de vida do Cookie
	data.setTime(data.getTime() + 60000);
	
	//Criando a estrutura do Cookie
	document.cookie = "primeiroCookie="+valorCookie+"; expires="+
	data.toUTCString()+"; path=/";
	
	window.location = "index.html";
	
	return "Sucesso!";
}

function lendoCookie(){

	//document.cookie retorna chave=valor
	var valor = document.cookie.split("=");
	return valor[1];
	
}

function validaCookie(){
	
	if( document.cookie.indexOf("primeiroCookie") == (-1)){
		window.location = "login.html";
	}
	
}

var count = 60;

function inicio(){
	
	if(count != 0){
		 count = count - 1;
		 document.getElementById("sessao").innerHTML = 
		 "Sua Sessão expira em :"+count;
		 
		 document.getElementById("bemVindo").innerHTML = lendoCookie();
		 setTimeout(inicio, 1000);
	}else{
		validaCookie();
	}
	
}














