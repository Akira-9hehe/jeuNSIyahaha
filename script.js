let joueur = document.getElementById("blue");
/* de la même façon, à compléter */
let ennemi = document.getElementById("red");
let scoreHTML  = document.getElementById("score");
let message = document.getElementById("message");
let yahaha = document.getElementById("yahaha");
let bruh = document.getElementById("bruh");
let wow = document.getElementById("wow");
let laugh = document.getElementById("laugh");
let m1 = document.getElementById("1");
let m2 = document.getElementById("2");
let m3 = document.getElementById("3");

m1.volume = 0.8; /* permet de régler le son à 80% */
m2.volume = 0.8;
m3.volume = 1; /* ne sert à rien mais facile à changer */
bruh.volume = 0.6;



let bouton_droite = document.getElementById("droite");
let bouton_gauche = document.getElementById("gauche");
let lv1 = document.getElementById("lv1")
let lv2 = document.getElementById("lv2")
let lv3 = document.getElementById("lv3")

let positionJoueur = 180;  
let ennemiX = 180;
let ennemiY = 0;

let v = 5; /* utilisé plus tard dans les fonctions descendreEnnemi() v1() v2() et v3() pour changer la vitesse */
let score = 0;



function deplacerJoueurClavier(event) {
	if (event.key == "ArrowRight") {
		deplacerDroite()
	}
	if (event.key == "ArrowLeft") {
		deplacerGauche()
	}
}

function deplacerDroite() {
	if (positionJoueur < 330 ) { /* <330 pour eviter qu'une partie du joueur dépasse du cadre */
		positionJoueur  =  positionJoueur + 20;
		joueur.style.left = positionJoueur +"px";
	}
}
	
function deplacerGauche() {
	if (positionJoueur > 19 ) { 
		positionJoueur  =  positionJoueur - 20;
		joueur.style.left = positionJoueur +"px";
	} 
}
	
	
	
	
function descendreEnnemi() {
	if (ennemiY < 340) { /* <340 pour éviter que l'ennemi dépasse du cadre */
		ennemiY  =  ennemiY + v; /* descent de v pixels à chaque interval */
		ennemi.style.top = ennemiY +"px";
	}else {
		if (ennemiX - positionJoueur < 54 & positionJoueur - ennemiX < 40) {
			score = score + 1;
			scoreHTML.innerHTML = score;
			yahaha.play(); /* joue le son quand le joueur gagne un point */
			if (score == 50) {
				message.innerHTML = "you won ! now go touch some grass";
				wow.play(); /* quand le score atteint 50, le joueur a gagné, un message s'affiche et un son est joué */
			}
		} else {
			score = score - 1;
			scoreHTML.innerHTML = score;
			bruh.play();
			if (score == -10) {
				message.innerHTML = "bahahaha you lose";
				laugh.play();
			}
		}
		ennemiY = 0
		ennemi.style.top = ennemiY +"px";
		ennemiX = Math.floor(Math.random()*320)
		ennemi.style.left = ennemiX +"px";
	}
}

function v1() {
	v = 5; /* au niveau 1, l'ennemi descent de 5 px par interval */
	score = 0;
	scoreHTML.innerHTML = score;
	message.innerHTML = "";
}
function v2() {
	v = 8;
	score = 0;
	scoreHTML.innerHTML = score;
	message.innerHTML = "";
}
function v3() {
	v = 10;
	score = 0;
	scoreHTML.innerHTML = score;
	message.innerHTML = "";
}



	
document.onkeydown = deplacerJoueurClavier;

bouton_droite.onclick = deplacerDroite;
bouton_gauche.onclick = deplacerGauche;
lv1.onclick = v1;
lv2.onclick = v2;
lv3.onclick = v3;


setInterval(descendreEnnemi, 30);
