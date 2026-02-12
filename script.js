// Données des gouvernorats avec UNE image chacun
const governoratesData = {
    tunis: {
        name: "Tunis", code: "TN-11", population: "1 056 247", area: "346 km²", capital: "Tunis", region: "Nord", color: "#C8102E",
        description: "Le gouvernorat de Tunis est le cœur politique, économique et culturel de la Tunisie.",
        monuments: ["La Médina de Tunis (UNESCO)", "Mosquée Zitouna", "Cathédrale Saint-Vincent-de-Paul", "Musée du Bardo"],
        specialites: ["Brik à l'œuf", "Lablabi", "Mloukhiya"],
        funFact: "La Médina de Tunis compte plus de 700 monuments historiques et est inscrite au patrimoine mondial de l'UNESCO depuis 1979.",
        image: "images/tunis.jpg"
    },
    ariana: {
        name: "Ariana", code: "TN-12", population: "576 088", area: "482 km²", capital: "Ariana", region: "Nord", color: "#2E7D32",
        description: "Le gouvernorat de l'Ariana, situé au nord de Tunis, est un important pôle résidentiel et administratif.",
        monuments: ["Palais d'Ennejma Ezzahra", "Parc Ennahli"],
        specialites: ["Pâtisseries tunisiennes"],
        funFact: "L'Ariana abrite le siège de plusieurs institutions internationales.",
        image: "images/ariana.jpg"
    },
    ben_arous: {
        name: "Ben Arous", code: "TN-13", population: "631 842", area: "761 km²", capital: "Ben Arous", region: "Nord", color: "#1976D2",
        description: "Ben Arous est un gouvernorat industriel majeur de la Tunisie.",
        monuments: ["Port de Radès", "Hammam-Lif", "Borj Cedria"],
        specialites: ["Poissons frais", "Fruits de mer"],
        funFact: "Ben Arous possède l'un des plus grands ports commerciaux de Tunisie.",
        image: "images/ben arous.jpg"
    },
    manouba: {
        name: "La Manouba", code: "TN-14", population: "379 518", area: "1 137 km²", capital: "La Manouba", region: "Nord", color: "#7CB342",
        description: "La Manouba est un gouvernorat agricole traditionnel situé à l'ouest de Tunis.",
        monuments: ["Mosquée de Mornag", "Parc National de Djebel Ressas"],
        specialites: ["Huile d'olive", "Produits maraîchers"],
        funFact: "La Manouba approvisionne la capitale en produits frais.",
        image: "images/manouba.png"
    },
    nabeul: {
        name: "Nabeul", code: "TN-21", population: "787 920", area: "2 788 km²", capital: "Nabeul", region: "Nord-Est (Cap Bon)", color: "#FF6F00",
        description: "Nabeul, située sur la péninsule du Cap Bon, est célèbre pour ses plages et son artisanat.",
        monuments: ["Hammamet", "Kerkouane (UNESCO)", "Kelibia", "Nabeul"],
        specialites: ["Poterie traditionnelle", "Agrumes", "Harissa"],
        funFact: "Kerkouane est la seule ville punique qui n'a jamais été reconstruite (UNESCO).",
        image: "images/nabeul.jpg"
    },
    zaghouan: {
        name: "Zaghouan", code: "TN-22", population: "176 965", area: "2 768 km²", capital: "Zaghouan", region: "Nord-Est", color: "#4A148C",
        description: "Zaghouan est un gouvernorat montagneux riche en histoire.",
        monuments: ["Temple des Eaux", "Aqueduc romain", "Djebel Zaghouan"],
        specialites: ["Eau minérale", "Miel de montagne"],
        funFact: "L'aqueduc romain de Zaghouan (132 km) alimentait Carthage en eau.",
        image: "images/zaghouan.jpg"
    },
    bizerte: {
        name: "Bizerte", code: "TN-23", population: "568 219", area: "3 750 km²", capital: "Bizerte", region: "Nord", color: "#0277BD",
        description: "Bizerte est un important port maritime stratégique.",
        monuments: ["Vieux Port", "Fort d'Espagne", "Ichkeul (UNESCO)", "Kasbah"],
        specialites: ["Poissons", "Couscous au poisson"],
        funFact: "Le Parc National de l'Ichkeul est un site UNESCO pour les oiseaux migrateurs.",
        image: "images/bizerte.jpg"
    },
    beja: {
        name: "Béja", code: "TN-31", population: "303 032", area: "3 740 km²", capital: "Béja", region: "Nord-Ouest", color: "#F9A825",
        description: "Béja est un gouvernorat agricole traditionnel.",
        monuments: ["Dougga (UNESCO)", "Kasbah de Béja", "Bulla Regia"],
        specialites: ["Blé dur", "Céréales"],
        funFact: "Dougga est l'un des sites romains les mieux préservés d'Afrique du Nord (UNESCO).",
        image: "images/beja.jpeg"
    },
    jendouba: {
        name: "Jendouba", code: "TN-32", population: "401 477", area: "3 102 km²", capital: "Jendouba", region: "Nord-Ouest", color: "#558B2F",
        description: "Jendouba est un gouvernorat montagneux riche en ressources naturelles.",
        monuments: ["Bulla Regia", "Chemtou", "Barrage de Sidi Salem"],
        specialites: ["Liège", "Miel"],
        funFact: "Jendouba possède les plus grandes forêts de chênes-lièges de Tunisie.",
        image: "images/jandouba.png"
    },
    kef: {
        name: "Le Kef", code: "TN-33", population: "243 156", area: "4 965 km²", capital: "Le Kef", region: "Nord-Ouest", color: "#6A1B9A",
        description: "Le Kef est un gouvernorat montagneux à la frontière algérienne.",
        monuments: ["Kasbah du Kef", "Basilique", "Grottes berbères"],
        specialites: ["Produits artisanaux", "Tapis"],
        funFact: "Le Kef, perchée à 800m d'altitude, offre une vue panoramique spectaculaire.",
        image: "images/el kef.jpg"
    },
    siliana: {
        name: "Siliana", code: "TN-34", population: "223 087", area: "4 631 km²", capital: "Siliana", region: "Nord-Ouest", color: "#E65100",
        description: "Siliana est un gouvernorat agricole et forestier.",
        monuments: ["Makthar", "Zama Regia"],
        specialites: ["Miel", "Céréales", "Huile d'olive"],
        funFact: "Siliana est surnommée 'le grenier de la Tunisie'.",
        image: "images/siliana.jpg"
    },
    kasserine: {
        name: "Kasserine", code: "TN-41", population: "465 851", area: "8 260 km²", capital: "Kasserine", region: "Centre-Ouest", color: "#BF360C",
        description: "Kasserine est le plus grand gouvernorat de Tunisie par superficie.",
        monuments: ["Sbeitla (UNESCO)", "Djebel Chambi"],
        specialites: ["Tapis de Kasserine", "Pistaches"],
        funFact: "Le Djebel Chambi (1 544m) est le point culminant de la Tunisie.",
        image: "images/kassrine.jpg"
    },
    kairouan: {
        name: "Kairouan", code: "TN-42", population: "570 579", area: "6 712 km²", capital: "Kairouan", region: "Centre", color: "#1565C0",
        description: "Kairouan est l'une des villes saintes de l'islam.",
        monuments: ["Grande Mosquée de Kairouan (UNESCO)", "Mosquée des Trois Portes", "Bassins des Aghlabides"],
        specialites: ["Makroudh", "Tapis de Kairouan"],
        funFact: "Kairouan est la 4ème ville sainte de l'Islam.",
        image: "images/kairouan.jpg"
    },
    sousse: {
        name: "Sousse", code: "TN-51", population: "674 971", area: "2 669 km²", capital: "Sousse", region: "Sahel (Centre-Est)", color: "#00838F",
        description: "Sousse est une ville côtière majeure du Sahel tunisien.",
        monuments: ["Médina de Sousse (UNESCO)", "Ribat", "Grande Mosquée"],
        specialites: ["Poissons grillés", "Huile d'olive"],
        funFact: "La Médina de Sousse (UNESCO) est un exemple d'architecture militaire arabe.",
        image: "images/sousse.jpg"
    },
    monastir: {
        name: "Monastir", code: "TN-52", population: "548 828", area: "1 019 km²", capital: "Monastir", region: "Sahel (Centre-Est)", color: "#D32F2F",
        description: "Monastir est une ville côtière réputée pour son tourisme.",
        monuments: ["Ribat de Monastir", "Mausolée Bourguiba", "Marina"],
        specialites: ["Poissons", "Huile d'olive"],
        funFact: "Le Ribat de Monastir (796) a servi de décor à 'Jésus de Nazareth'.",
        image: "images/monastir.jpg"
    },
    mahdia: {
        name: "Mahdia", code: "TN-53", population: "416 153", area: "2 966 km²", capital: "Mahdia", region: "Sahel (Centre-Est)", color: "#7B1FA2",
        description: "Mahdia est une ville côtière avec un riche passé historique.",
        monuments: ["Skifa El Kahla", "Grande Mosquée", "Port de pêche"],
        specialites: ["Poissons", "Textile", "Soie"],
        funFact: "Mahdia fut la capitale des Fatimides au Xe siècle.",
        image: "images/mahdia.jpg"
    },
    sidi_bouzid: {
        name: "Sidi Bouzid", code: "TN-61", population: "429 912", area: "7 405 km²", capital: "Sidi Bouzid", region: "Centre-Sud", color: "#F57C00",
        description: "Sidi Bouzid est le berceau du Printemps arabe.",
        monuments: ["Place du 17 décembre", "Marché central"],
        specialites: ["Tomates", "Pommes", "Produits agricoles"],
        funFact: "Sidi Bouzid est le point de départ de la Révolution tunisienne de 2011.",
        image: "images/sidi bouzid.jpg"
    },
    sfax: {
        name: "Sfax", code: "TN-62", population: "955 421", area: "7 545 km²", capital: "Sfax", region: "Sud-Est", color: "#00796B",
        description: "Sfax est la deuxième plus grande ville de Tunisie.",
        monuments: ["Médina de Sfax", "Musée Dar Jallouli", "Îles Kerkennah"],
        specialites: ["Huile d'olive", "Produits de la mer"],
        funFact: "Sfax produit 40% de l'huile d'olive tunisienne.",
        image: "images/sfax.jpg"
    },
    gabes: {
        name: "Gabès", code: "TN-71", population: "374 300", area: "7 166 km²", capital: "Gabès", region: "Sud-Est", color: "#4CAF50",
        description: "Gabès est un oasis côtier unique en Méditerranée.",
        monuments: ["Oasis de Gabès", "Chenini", "Marché aux épices"],
        specialites: ["Dattes", "Henné"],
        funFact: "Gabès est le seul oasis maritime de Méditerranée.",
        image: "images/gabes.jpg"
    },
    medenine: {
        name: "Médenine", code: "TN-72", population: "479 520", area: "9 167 km²", capital: "Médenine", region: "Sud-Est", color: "#FF5722",
        description: "Médenine est connu pour ses ksour et l'île de Djerba.",
        monuments: ["Ksar Ouled Soltane", "Ksar Haddada", "Île de Djerba", "Ghriba"],
        specialites: ["Artisanat berbère", "Poterie de Djerba"],
        funFact: "Les ksour de Médenine ont servi de décor pour Star Wars.",
        image: "images/mednine.webp"
    },
    tataouine: {
        name: "Tataouine", code: "TN-73", population: "149 453", area: "38 889 km²", capital: "Tataouine", region: "Sud", color: "#795548",
        description: "Tataouine est célèbre pour ses paysages lunaires.",
        monuments: ["Ksar Ouled Soltane", "Chenini", "Douiret"],
        specialites: ["Artisanat berbère", "Tapis"],
        funFact: "Le nom de la planète Tatooine dans Star Wars vient de Tataouine.",
        image: "images/tataouine.jpg"
    },
    gafsa: {
        name: "Gafsa", code: "TN-81", population: "337 331", area: "8 990 km²", capital: "Gafsa", region: "Sud-Ouest", color: "#616161",
        description: "Gafsa est un gouvernorat minier historique.",
        monuments: ["Piscines romaines", "Musée archéologique", "Oasis de Gafsa"],
        specialites: ["Phosphates", "Dattes"],
        funFact: "Les piscines romaines de Gafsa sont alimentées par des sources depuis 2000 ans.",
        image: "images/Gafsa.jpg"
    },
    tozeur: {
        name: "Tozeur", code: "TN-82", population: "107 912", area: "5 593 km²", capital: "Tozeur", region: "Sud-Ouest", color: "#FFB300",
        description: "Tozeur est une oasis légendaire du Sahara.",
        monuments: ["Chott el-Jérid", "Oasis de Tozeur", "Musée Dar Chraiet", "Ong Jmel"],
        specialites: ["Dattes Deglet Nour", "Artisanat"],
        funFact: "Tozeur produit les meilleures dattes Deglet Nour au monde.",
        image: "images/tozeur.jpg"
    },
    kebili: {
        name: "Kébili", code: "TN-83", population: "156 961", area: "22 454 km²", capital: "Kébili", region: "Sud", color: "#FF6F00",
        description: "Kébili est un gouvernorat saharien.",
        monuments: ["Douz", "Ksar Ghilane", "Grand Erg Oriental"],
        specialites: ["Dattes", "Festival du Sahara"],
        funFact: "Douz, la 'porte du Sahara', accueille le Festival International du Sahara.",
        image: "images/kebili.jpg"
    }
};

// Variables globales
const modal = document.getElementById('info-modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const themeToggle = document.getElementById('themeToggle');
const mapImage = document.getElementById('mapImage');

// Niveau de zoom actuel
let currentZoom = 1;

// Tableau des favoris (stocké dans le localStorage)
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Initialisation
// Quand la page est complètement chargée
document.addEventListener('DOMContentLoaded', () => {
    initializeMap();       // Active la carte
    initializeSearch();     // Active la recherche
    initializeTheme();       // Active le thème dark/light
    initializeZoom();         // Active les boutons zoom
    updateFavoritesCount();    // Met à jour le compteur favoris
});

// Gestion de la carte
function initializeMap() {
     // Pour chaque zone <area> de la carte
    document.querySelectorAll('area').forEach(area => {
        // Quand on clique sur un gouvernorat
        area.addEventListener('click', function(e) {
            e.preventDefault(); // Empêche le comportement par défaut
            const govCode = this.getAttribute('data-gov'); // Récupère son code
            const govData = governoratesData[govCode]; // Récupère ses données

            if (govData) showModal(govData, govCode);// Affiche le modal avec les infos du gouvernorat
        });

        // Change le curseur en pointeur quand on survole une zone cliquable
        area.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
}

// Affichage du modal
function showModal(data, govCode) {
    const isFavorite = favorites.includes(govCode);
    const favoriteIcon = isFavorite ? 'fas fa-heart' : 'far fa-heart';
    
    modalBody.innerHTML = `
        <div class="governorate-header" style="background: linear-gradient(135deg, ${data.color} 0%, ${adjustColor(data.color, -20)} 100%);">
            <button class="favorite-btn" onclick="toggleFavorite('${govCode}')" title="${isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}">
                <i class="${favoriteIcon}"></i>
            </button>
            <h2>${data.name}</h2>
            <span class="code">Code ISO: ${data.code}</span>
        </div>
        
        <div class="governorate-image" style="background-image: url('${data.image}')">
            <div class="image-overlay"></div>
        </div>
        
        <div class="governorate-info">
            <div class="info-grid">
                <div class="info-card" style="border-left-color: ${data.color}">
                    <i class="fas fa-users"></i>
                    <h4>Population</h4>
                    <p>${data.population}</p>
                </div>
                <div class="info-card" style="border-left-color: ${data.color}">
                    <i class="fas fa-expand-arrows-alt"></i>
                    <h4>Superficie</h4>
                    <p>${data.area}</p>
                </div>
                <div class="info-card" style="border-left-color: ${data.color}">
                    <i class="fas fa-map-marker-alt"></i>
                    <h4>Chef-lieu</h4>
                    <p>${data.capital}</p>
                </div>
                <div class="info-card" style="border-left-color: ${data.color}">
                    <i class="fas fa-map"></i>
                    <h4>Région</h4>
                    <p>${data.region}</p>
                </div>
            </div>
            
            <div class="description">
                <h4><i class="fas fa-info-circle"></i> Description</h4>
                <p>${data.description}</p>
            </div>
            
            ${data.monuments && data.monuments.length > 0 ? `
                <div class="monuments">
                    <h4><i class="fas fa-monument"></i> Monuments & Sites</h4>
                    <ul>
                        ${data.monuments.map(m => `<li>${m}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
            
            ${data.specialites && data.specialites.length > 0 ? `
                <div class="specialties">
                    <h4><i class="fas fa-utensils"></i> Spécialités</h4>
                    <div class="specialty-tags">
                        ${data.specialites.map(s => `<span class="tag" style="background: ${data.color}20; color: ${data.color}">${s}</span>`).join('')}
                    </div>
                </div>
            ` : ''}
            
            ${data.funFact ? `
                <div class="fun-fact">
                    <h4><i class="fas fa-lightbulb"></i> Le saviez-vous ?</h4>
                    <p>${data.funFact}</p>
                </div>
            ` : ''}
            
            <div class="modal-actions">
                <button class="action-btn" onclick="shareGovernorate('${govCode}')" style="background: ${data.color}">
                    <i class="fas fa-share-alt"></i> Partager
                </button>
                <button class="action-btn" onclick="downloadInfo('${govCode}')" style="background: ${data.color}">
                    <i class="fas fa-download"></i> Télécharger
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Favoris
function toggleFavorite(govCode) {
    const index = favorites.indexOf(govCode);
    if (index > -1) favorites.splice(index, 1);
    else favorites.push(govCode);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesCount();
    showModal(governoratesData[govCode], govCode);
}

function updateFavoritesCount() {
    document.getElementById('favoritesCount').textContent = favorites.length;
}

// Recherche
function initializeSearch() {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length === 0) {
            searchResults.style.display = 'none';
            return;
        }
        
        const results = Object.entries(governoratesData)
            .filter(([code, data]) => 
                data.name.toLowerCase().includes(query) ||
                data.capital.toLowerCase().includes(query) ||
                data.region.toLowerCase().includes(query)
            )
            .slice(0, 5);
        
        if (results.length > 0) {
            searchResults.innerHTML = results.map(([code, data]) => `
                <div class="search-result-item" onclick="selectGovernorate('${code}')">
                    <i class="fas fa-map-marker-alt" style="color: ${data.color}"></i>
                    <div>
                        <strong>${data.name}</strong>
                        <small>${data.region}</small>
                    </div>
                </div>
            `).join('');
            searchResults.style.display = 'block';
        } else {
            searchResults.innerHTML = '<div class="search-result-item">Aucun résultat trouvé</div>';
            searchResults.style.display = 'block';
        }
    });
    
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchResults.style.display = 'none';
        }
    });
}

function selectGovernorate(govCode) {
    searchResults.style.display = 'none';
    searchInput.value = '';
    showModal(governoratesData[govCode], govCode);
}

// Thème
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    themeToggle.querySelector('i').className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Zoom
function initializeZoom() {
    document.getElementById('zoomIn').addEventListener('click', () => {
        currentZoom = Math.min(currentZoom + 0.2, 2);
        updateZoom();
    });
    
    document.getElementById('zoomOut').addEventListener('click', () => {
        currentZoom = Math.max(currentZoom - 0.2, 0.5);
        updateZoom();
    });
    
    document.getElementById('resetZoom').addEventListener('click', () => {
        currentZoom = 1;
        updateZoom();
    });
}

function updateZoom() {
    mapImage.style.transform = `scale(${currentZoom})`;
}

// Partage
function shareGovernorate(govCode) {
    const data = governoratesData[govCode];
    const text = `Découvrez ${data.name} - ${data.description}`;
    
    if (navigator.share) {
        navigator.share({
            title: `Gouvernorat de ${data.name}`,
            text: text,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(text);
        alert('Informations copiées dans le presse-papier !');
    }
}

// Téléchargement
function downloadInfo(govCode) {
    const data = governoratesData[govCode];
    const content = `
GOUVERNORAT DE ${data.name.toUpperCase()}
${'-'.repeat(50)}

Code ISO: ${data.code}
Population: ${data.population}
Superficie: ${data.area}
Chef-lieu: ${data.capital}
Région: ${data.region}

DESCRIPTION:
${data.description}

${data.monuments ? `MONUMENTS & SITES:\n${data.monuments.map(m => `- ${m}`).join('\n')}` : ''}

${data.specialites ? `SPÉCIALITÉS:\n${data.specialites.map(s => `- ${s}`).join('\n')}` : ''}

${data.funFact ? `LE SAVIEZ-VOUS?\n${data.funFact}` : ''}
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.name}.txt`;
    a.click();
}

// Utilitaires
function adjustColor(color, amount) {
    return '#' + color.replace(/^#/, '').replace(/../g, color => ('0' + Math.min(255, Math.max(0, parseInt(color, 16) + amount)).toString(16)).substr(-2));
}

// Fermeture modal
closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// Raccourcis clavier
document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('show') && e.key === 'Escape') {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});
