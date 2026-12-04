/* Dados iniciais do site.
   REAL: nomes das cartas iniciais (edite antes de publicar).
   CLUBS_RAW: times para escolher na carta. Formato: Nome|cor1|cor2 (hex sem #). Linhas com @ separam por país.
   O site desenha o escudo com as cores e as iniciais do time; não há escudos oficiais (marcas registradas). */
const REAL=["Gustavo Aguiar", "Felipe Correia", "Fatarelli", "Léo Alves", "Cadu", "Gabriel Oliveira", "Bruno Rezende", "Eduardo", "Vitor Rocha", "Lucas", "Leonardo", "Caio Dias", "Faustin", "Soldado"];
const CLUBS_RAW=`@Brasil
Flamengo|d00000|000000
Fluminense|7b1e3a|00794a
Botafogo|000000|ffffff
Vasco da Gama|000000|ffffff
Corinthians|000000|ffffff
Palmeiras|006437|ffffff
São Paulo|e30613|000000
Santos|ffffff|000000
Grêmio|0d80bf|000000
Internacional|e30613|ffffff
Cruzeiro|0033a0|ffffff
Atlético Mineiro|000000|ffffff
América Mineiro|00794a|000000
Bahia|0033a0|e30613
Vitória|e30613|000000
Fortaleza|0033a0|e30613
Ceará|000000|ffffff
Sport Recife|e30613|000000
Náutico|e30613|ffffff
Santa Cruz|e30613|000000
Athletico Paranaense|e30613|000000
Coritiba|00694b|ffffff
Paraná Clube|0033a0|e30613
Maringá FC|f6c500|000000
Londrina|0b5fa5|ffffff
Cianorte|f7931e|000000
FC Cascavel|0b5fa5|ffffff
Goiás|006b3f|ffffff
Atlético Goianiense|e30613|000000
Vila Nova|e30613|ffffff
Cuiabá|f2c200|006b3f
Red Bull Bragantino|ffffff|e30613
Juventude|00a650|ffffff
Chapecoense|00a650|ffffff
Avaí|0b5fa5|ffffff
Figueirense|000000|ffffff
Criciúma|f7c600|000000
Ponte Preta|000000|ffffff
Guarani|00a650|ffffff
Mirassol|f7c600|00a650
Novorizontino|f7c600|000000
Botafogo-SP|e30613|000000
Ituano|e30613|000000
Operário-PR|000000|ffffff
Remo|0b3d91|ffffff
Paysandu|0b5fa5|ffffff
CRB|e30613|ffffff
CSA|0b5fa5|ffffff
ABC|000000|ffffff
América-RN|e30613|ffffff
Campinense|e30613|000000
Sampaio Corrêa|f7c600|e30613
Tombense|f7c600|0b3d91
Volta Redonda|f7c600|000000
Brusque|f7c600|0b3d91
Amazonas|000000|f7c600
@Argentina
Boca Juniors|0b3d91|f7c600
River Plate|ffffff|e30613
Racing Club|6ec6f0|ffffff
Independiente|e30613|ffffff
San Lorenzo|0b3d91|e30613
Estudiantes|e30613|ffffff
Vélez Sarsfield|ffffff|0b3d91
Lanús|7b1e3a|ffffff
Newell's Old Boys|e30613|000000
Rosario Central|0b3d91|f7c600
Talleres|0b3d91|ffffff
Belgrano|6ec6f0|ffffff
Argentinos Juniors|e30613|ffffff
Huracán|ffffff|e30613
Banfield|00a650|ffffff
Defensa y Justicia|f7c600|00a650
Gimnasia La Plata|0b3d91|ffffff
Godoy Cruz|0b3d91|ffffff
Tigre|0b3d91|e30613
Platense|7b3f1d|ffffff
Colón|e30613|000000
Unión de Santa Fe|e30613|ffffff
Central Córdoba|000000|ffffff
Barracas Central|e30613|ffffff
@América do Sul
Peñarol|f7c600|000000
Nacional (Uruguai)|ffffff|0b3d91
Defensor Sporting|6a1b9a|ffffff
Danubio|ffffff|000000
Colo-Colo|ffffff|000000
Universidad de Chile|0b3d91|e30613
Universidad Católica|ffffff|0b3d91
Cobreloa|f7931e|ffffff
Palestino|00a650|e30613
Huachipato|000000|0b3d91
Olimpia|ffffff|000000
Cerro Porteño|0b3d91|e30613
Libertad|ffffff|000000
Guaraní|f7c600|000000
Alianza Lima|0b3d91|ffffff
Universitario|f5e6b3|7b1e3a
Sporting Cristal|6ec6f0|ffffff
Melgar|e30613|000000
Bolívar|6ec6f0|ffffff
The Strongest|f7c600|000000
LDU Quito|ffffff|0b3d91
Barcelona SC|f7c600|000000
Emelec|0b3d91|ffffff
Independiente del Valle|000000|0b3d91
Atlético Nacional|00a650|ffffff
Millonarios|0b3d91|ffffff
América de Cali|e30613|ffffff
Junior de Barranquilla|e30613|ffffff
Deportivo Cali|00a650|ffffff
Independiente Santa Fe|e30613|ffffff
Once Caldas|ffffff|e30613
Caracas FC|e30613|000000
Deportivo Táchira|f7c600|000000
@México
América|f7c600|0b3d91
Chivas Guadalajara|e30613|ffffff
Cruz Azul|0b3d91|ffffff
Pumas UNAM|0b3d91|f7c600
Tigres UANL|f7c600|0b3d91
Monterrey|0b3d91|ffffff
Santos Laguna|00a650|ffffff
León|00a650|f7c600
Toluca|e30613|ffffff
Pachuca|0b3d91|ffffff
Atlas|e30613|000000
Necaxa|e30613|ffffff
Puebla|0b3d91|ffffff
Querétaro|0b3d91|000000
Mazatlán|6a1b9a|ffffff
Tijuana|e30613|000000
FC Juárez|00a650|000000
Atlético San Luis|e30613|0b3d91
@Estados Unidos e Canadá
Inter Miami|f7b5cd|000000
LA Galaxy|0b3d91|f7c600
LAFC|000000|c39e6d
Seattle Sounders|5d9731|0b3d91
New York Red Bulls|e30613|0b3d91
New York City FC|6cabdd|f58426
Atlanta United|a50034|000000
Portland Timbers|00482b|f7c600
Toronto FC|e30613|a1a1a1
CF Montréal|0b3d91|000000
Vancouver Whitecaps|ffffff|0b3d91
Philadelphia Union|0b3d91|f7c600
Columbus Crew|f7c600|000000
Orlando City|6a1b9a|ffffff
Austin FC|00b140|000000
FC Cincinnati|f05323|0b3d91
@Inglaterra
Manchester United|da291c|fbe122
Manchester City|6cabdd|ffffff
Liverpool|c8102e|ffffff
Chelsea|034694|ffffff
Arsenal|ef0107|ffffff
Tottenham|ffffff|132257
Newcastle United|000000|ffffff
Aston Villa|670e36|95bfe5
West Ham|7a263a|1bb1e7
Everton|003399|ffffff
Leicester City|003090|fdbe11
Leeds United|ffffff|ffcd00
Brighton|0057b8|ffffff
Wolverhampton|fdb913|000000
Nottingham Forest|dd0000|ffffff
Crystal Palace|1b458f|c4122e
Fulham|ffffff|000000
Bournemouth|da291c|000000
Brentford|e30613|ffffff
Southampton|d71920|ffffff
Burnley|6c1d45|99d6ea
Sheffield United|ee2737|ffffff
Sunderland|eb172b|ffffff
Middlesbrough|e30613|ffffff
Norwich City|00a650|f7e000
West Bromwich Albion|122f67|ffffff
Stoke City|e03a3e|ffffff
Birmingham City|0b3d91|ffffff
Coventry City|6cb4e4|ffffff
Derby County|ffffff|000000
Blackburn Rovers|0b3d91|ffffff
Sheffield Wednesday|0b3d91|ffffff
Swansea City|ffffff|000000
Cardiff City|0b3d91|ffffff
Millwall|0b3d91|ffffff
Luton Town|f78f1e|0b3d91
Ipswich Town|0b3d91|ffffff
Hull City|f5a21e|000000
Preston North End|ffffff|0b3d91
Queens Park Rangers|0b3d91|ffffff
Bristol City|e30613|ffffff
Watford|fbee23|e30613
Plymouth Argyle|00483a|ffffff
Wrexham|e30613|ffffff
@Escócia e Irlanda
Celtic|00873e|ffffff
Rangers|1b458f|ffffff
Aberdeen|e30613|ffffff
Hearts|7b1e3a|ffffff
Hibernian|00a650|ffffff
Dundee United|f7931e|000000
Shamrock Rovers|00a650|ffffff
Bohemians|e30613|000000
@Espanha
Real Madrid|ffffff|febe10
Barcelona|a50044|004d98
Atlético de Madrid|cb3524|272e61
Sevilla|ffffff|e30613
Valencia|ffffff|000000
Villarreal|f7d000|0b3d91
Real Sociedad|0b3d91|ffffff
Athletic Bilbao|e30613|ffffff
Real Betis|00954c|ffffff
Celta de Vigo|6cb4e4|ffffff
Osasuna|d91a21|0a346f
Getafe|005999|ffffff
Rayo Vallecano|ffffff|e30613
Mallorca|e30613|000000
Girona|e30613|ffffff
Espanyol|0b5fa5|ffffff
Alavés|0b3d91|ffffff
Las Palmas|f7d117|0b3d91
Cádiz|f7d117|0b3d91
Granada|e30613|ffffff
Almería|e30613|ffffff
Real Valladolid|6a1b9a|ffffff
Real Zaragoza|ffffff|0b3d91
Deportivo La Coruña|0b3d91|ffffff
Sporting Gijón|e30613|ffffff
Levante|0b3d91|e30613
Elche|00a650|ffffff
Real Oviedo|0b3d91|ffffff
Racing Santander|00a650|ffffff
Málaga|0b5fa5|ffffff
@Itália
Juventus|000000|ffffff
Milan|fb090b|000000
Inter de Milão|0068a8|000000
Napoli|12a0d7|ffffff
Roma|8e1f2f|f0bc42
Lazio|87d8f7|ffffff
Atalanta|1e71b8|000000
Fiorentina|5a2d82|ffffff
Torino|8a1538|ffffff
Bologna|1a2f5a|a21c26
Udinese|000000|ffffff
Sassuolo|00a650|000000
Genoa|a21c26|0b3d91
Sampdoria|0b5fa5|ffffff
Hellas Verona|f7c600|0b3d91
Cagliari|a21c26|0b3d91
Lecce|f7c600|e30613
Empoli|0b5fa5|ffffff
Parma|ffffff|f7c600
Como|0b5fa5|ffffff
Monza|e30613|ffffff
Palermo|f7a8c4|000000
Venezia|00a650|f7931e
Cremonese|e30613|888888
Pisa|0b3d91|000000
Bari|ffffff|e30613
Brescia|0b3d91|ffffff
Salernitana|7b1e3a|ffffff
Spezia|ffffff|000000
Frosinone|f7c600|0b3d91
@Alemanha
Bayern de Munique|dc052d|ffffff
Borussia Dortmund|fde100|000000
Bayer Leverkusen|e32221|000000
RB Leipzig|dd0741|ffffff
Eintracht Frankfurt|e1000f|000000
Schalke 04|004d9d|ffffff
Werder Bremen|1d9053|ffffff
Wolfsburg|65b32e|ffffff
Borussia Mönchengladbach|000000|00a650
Stuttgart|ffffff|e32219
Hoffenheim|1961b5|ffffff
Freiburg|e30613|000000
Mainz 05|c3141e|ffffff
Union Berlin|eb1923|ffffff
Hertha Berlin|0b3d91|ffffff
Augsburg|ba3733|00a650
Köln|e30613|ffffff
Hamburgo|0b3d91|ffffff
Hannover 96|00a650|000000
Nuremberg|8b1c2c|000000
St. Pauli|6f4e37|ffffff
Fortuna Düsseldorf|e30613|ffffff
Heidenheim|e30613|0b3d91
Bochum|0b5fa5|ffffff
Holstein Kiel|0b3d91|e30613
@França
Paris Saint-Germain|004170|da291c
Olympique de Marselha|2faee0|ffffff
Olympique Lyonnais|ffffff|1a3a8f
Monaco|e30613|ffffff
Lille|e30613|1a2c5a
Nice|e30613|000000
Rennes|e30613|000000
Lens|f7c600|e30613
Nantes|f7d117|00a650
Strasbourg|0b5fa5|ffffff
Montpellier|0b3d91|f7931e
Toulouse|6a1b9a|ffffff
Reims|e30613|ffffff
Brest|e30613|ffffff
Saint-Étienne|00a650|ffffff
Bordeaux|0b3d91|ffffff
Auxerre|ffffff|0b5fa5
Angers|000000|ffffff
Lorient|f7931e|000000
Le Havre|0b5fa5|6cb4e4
@Portugal
Benfica|e30613|ffffff
Porto|0b3d91|ffffff
Sporting CP|00954c|ffffff
Braga|e30613|ffffff
Vitória de Guimarães|ffffff|000000
Boavista|000000|ffffff
Famalicão|0b3d91|ffffff
Rio Ave|00a650|ffffff
Gil Vicente|e30613|0b3d91
Estoril Praia|f7d117|0b3d91
Moreirense|00a650|ffffff
Casa Pia|000000|ffffff
Arouca|f7d117|0b3d91
Nacional da Madeira|000000|ffffff
Marítimo|00a650|e30613
@Holanda e Bélgica
Ajax|d2122e|ffffff
PSV Eindhoven|e30613|ffffff
Feyenoord|e30613|ffffff
AZ Alkmaar|e30613|ffffff
FC Twente|e30613|ffffff
FC Utrecht|e30613|ffffff
Vitesse|f7c600|000000
Heerenveen|0b5fa5|ffffff
Groningen|00a650|ffffff
NEC Nijmegen|e30613|00a650
Anderlecht|5b2a86|ffffff
Club Brugge|0b3d91|000000
Standard de Liège|e30613|ffffff
Genk|0b3d91|ffffff
Gent|0b3d91|ffffff
Antwerp|e30613|ffffff
Union Saint-Gilloise|f7c600|0b3d91
Cercle Brugge|00a650|000000
@Suíça e Áustria
Young Boys|f7c600|000000
Basel|e30613|0b3d91
Zürich|ffffff|0b3d91
Servette|7b1e3a|ffffff
Red Bull Salzburg|e30613|ffffff
Rapid Viena|00a650|ffffff
Austria Viena|6a1b9a|ffffff
Sturm Graz|000000|ffffff
LASK|ffffff|000000
@Turquia e Grécia
Galatasaray|f7a600|c8102e
Fenerbahçe|f7d117|0b2a6f
Beşiktaş|000000|ffffff
Trabzonspor|7b1e3a|0b5fa5
Başakşehir|f7931e|0b2a6f
Olympiacos|e30613|ffffff
Panathinaikos|00a650|ffffff
AEK Atenas|f7d117|000000
PAOK|000000|ffffff
@Leste Europeu e Israel
Zenit|0b6fb8|ffffff
Spartak Moscou|e30613|ffffff
CSKA Moscou|e30613|0b3d91
Lokomotiv Moscou|00a650|e30613
Dínamo Moscou|0b3d91|ffffff
Krasnodar|00a650|000000
Shakhtar Donetsk|f7931e|000000
Dínamo de Kiev|ffffff|0b3d91
Legia Varsóvia|00a650|ffffff
Lech Poznań|0b3d91|ffffff
Sparta Praga|7b1e3a|0b3d91
Slavia Praga|e30613|ffffff
Viktoria Plzeň|e30613|0b3d91
Ferencváros|00a650|ffffff
FCSB|e30613|0b3d91
Dínamo Zagreb|0b3d91|ffffff
Hajduk Split|ffffff|0b3d91
Estrela Vermelha|e30613|ffffff
Partizan|000000|ffffff
Ludogorets|00a650|ffffff
Maccabi Tel Aviv|f7d117|0b3d91
Maccabi Haifa|00a650|ffffff
@Países nórdicos
Malmö|6cb4e4|ffffff
AIK|000000|f7d117
Djurgården|0b5fa5|e30613
Copenhague|ffffff|0b3d91
Brøndby|f7d117|0b3d91
Midtjylland|000000|e30613
Rosenborg|ffffff|000000
Bodø/Glimt|f7d117|000000
Molde|0b5fa5|ffffff
HJK Helsinque|0b5fa5|ffffff
Häcken|f7d117|000000
@Ásia e Oceania
Al-Nassr|f7d117|0b3d91
Al-Hilal|0b3d91|ffffff
Al-Ittihad|f7d117|000000
Al-Ahli|00a650|ffffff
Al-Ain|6a1b9a|ffffff
Al-Sadd|7b1e3a|ffffff
Persepolis|e30613|ffffff
Esteghlal|0b5fa5|ffffff
Urawa Reds|e30613|000000
Kashima Antlers|7b1e3a|0b3d91
Vissel Kobe|7b1e3a|ffffff
Yokohama F. Marinos|0b3d91|ffffff
Gamba Osaka|0b3d91|000000
Cerezo Osaka|f78fb3|0b3d91
Sanfrecce Hiroshima|6a1b9a|ffffff
Jeonbuk Hyundai|00a650|ffffff
Ulsan HD|0b5fa5|f7d117
FC Seoul|e30613|000000
Shanghai Port|e30613|ffffff
Guangzhou FC|e30613|ffffff
Beijing Guoan|00a650|f7d117
Melbourne Victory|0b3d91|ffffff
Sydney FC|6cb4e4|ffffff
@África
Al Ahly|e30613|ffffff
Zamalek|ffffff|e30613
Wydad Casablanca|e30613|ffffff
Raja Casablanca|00a650|ffffff
Espérance de Tunis|f7d117|e30613
Mamelodi Sundowns|f7d117|0b3d91
Kaizer Chiefs|f7d117|000000
Orlando Pirates|000000|ffffff
TP Mazembe|000000|ffffff
Asante Kotoko|e30613|ffffff
Enyimba|0b5fa5|ffffff
ES Sétif|000000|ffffff
CR Belouizdad|e30613|ffffff
Simba SC|e30613|ffffff
Young Africans|00a650|f7d117`;
const CLUBS=(()=>{let c='';const o=[];CLUBS_RAW.split('\n').forEach(l=>{l=l.trim();if(!l)return;if(l[0]==='@')c=l.slice(1);else{const[n,a,b]=l.split('|');o.push([n,c,'#'+a,'#'+b])}});return o})();
