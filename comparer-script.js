const urlDonnees = 'depistage.json';
const echelleAreole = 2;

let departements = [];
let choix = { a: '75', b: '93' };   

const resultat = document.getElementById('resultat');
const liste = document.getElementById('liste-departements');
const anneeSelect = document.getElementById('annee');


function trouverClasse(taux) {
  if (taux < 35) {
    return 'faible';
  } else if (taux <= 50) {
    return 'moyen';
  } else {
    return 'eleve';
  }
}

function formater(nombre) {
  return nombre.toFixed(1).replace('.', ',');
}

//Fonction qui ajoute les signes + ou - devant les nombres 
function avecSigne(nombre) {
  if (nombre > 0) {
    return '+' + formater(nombre);
  }
  return formater(nombre);
}

function trouverParCode(code) {
  return departements.find(function (d) {
    return d.code === code;
  });
}

// Fonction qui permet de retrouver un département par "Nom (Num du département)", ou par nom ou numéro du département
function trouverParTexte(texte, large) {
  texte = texte.trim().toLowerCase();

  return departements.find(function (d) {
    const nom = d.nom.toLowerCase();
    const code = d.code.toLowerCase();
    return texte === nom + ' (' + code + ')' || (large && (texte === nom || texte === code));
  });
}

// // Génère le HTML d'une colonne de comparaison (nom, année, taux, visuel(sein) et évolution depuis 2005).
function creerColonne(departement, annee) {
  const donnees = departement.annees[annee];
  const debut = departement.annees['2005'];

  let html =
    '<div class="colonne">' +
      '<h2>' + departement.nom + '</h2>' +
      '<p class="petit">Année ' + annee + '</p>';

  // Si certaines années n'ont pas de donnée (valeur null dans le JSON)
  if (donnees.taux == null) {
    return html + '<p class="petit">Donnée non disponible</p></div>';
  }

  html +=
    '<p class="grand-taux">' + formater(donnees.taux) + ' %</p>' +
    '<p class="petit">Taux de participation</p>' +
    '<div class="sein ' + trouverClasse(donnees.taux) + '" aria-hidden="true">' +
      '<div class="areole" style="width:' + donnees.rayon * echelleAreole + '%">' +
        '<div class="mamelon"></div>' +
      '</div>' +
    '</div>';


    // Affiche l'évolution depuis 2005 (sauf si l'année choisie est 2005, ou si le taux de 2005 manque)
  if (annee !== '2005' && debut.taux != null) {
    html += '<p class="petit">Évolution : ' + avecSigne(donnees.taux - debut.taux) + ' points depuis 2005</p>';
  }

  return html + '</div>';
}

// Redessine le résultat
function afficher() {
  const annee = anneeSelect.value;
  const a = trouverParCode(choix.a);
  const b = trouverParCode(choix.b);

  resultat.innerHTML = creerColonne(a, annee) + creerColonne(b, annee);
}

// Écrit le département choisi dans la barre de recherche
function afficherChoix(cote) {
  const departement = trouverParCode(choix[cote]);
  document.getElementById('recherche-dept-' + cote).value = departement.nom + ' (' + departement.code + ')';
}

// Gèrer la barre de recherche du côté "a" ou "b"
function ecouterChamp(cote) {
  const champ = document.getElementById('recherche-dept-' + cote);

  function choisir(departement) {
    choix[cote] = departement.code;
    afficherChoix(cote);       
    afficher();
  }

  // Clic sur une suggestion de la liste
  champ.addEventListener('input', function () {
    const departement = trouverParTexte(champ.value, false);
    if (departement) {
      choisir(departement);
    }
  });

  // Recherche plus simple des départements ("Paris" ou "75") 
  champ.addEventListener('change', function () {
    const departement = trouverParTexte(champ.value, true);
    if (departement) {
      choisir(departement);
    }
  });
}

// Charger le fichier JSON 
const reponse = await fetch(urlDonnees);
departements = await reponse.json();

// Trie les départements par numéro croissant
departements.sort(function (a, b) {
  return Number(a.code) - Number(b.code);
});

// Ajoute chaque département sous forme de suggestion "Nom (numéro département)" dans la liste
for (let i = 0; i < departements.length; i++) {
  const option = document.createElement('option');
  option.value = departements[i].nom + ' (' + departements[i].code + ')';
  liste.appendChild(option);
}

ecouterChamp('a');
ecouterChamp('b');
anneeSelect.addEventListener('change', afficher);

afficherChoix('a');
afficherChoix('b');
afficher();