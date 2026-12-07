//Umhauencounter
let umhautabelle = [" | Neutral", " | Überrascht", " | Umgehauen", " | Zusammengebrochen", " | Exitus Mortus"]
let umgehauen = 0;
document.getElementById("output").innerHTML = 0
document.getElementById("output2").innerHTML = umhautabelle[0]
function umhauen() {
  umgehauen++;
  if (umgehauen === 5) {
    alert("Schon zum 5. Mal umgehauen. So spannend?");
  } else if (umgehauen === 1) {
    alert("Es hat Sie umgehauen, oder?");
  } else if (umgehauen > 5) {
    alert("Slso nach dem " + umgehauen +
      ". Mal umgehauen sollten Sie aufhören.");
  } else {
    alert("Schon zum " + umgehauen + " . mal umgehauen?" );
  };
  document.getElementById("output").innerHTML = umgehauen;
  //Anzahl
  if (umgehauen === 1) {
    document.getElementById("output2").innerHTML = umhautabelle[1]
  } else if (umgehauen < 6) {
    document.getElementById("output2").innerHTML = umhautabelle[2]
  } else if (umgehauen < 101) {
    document.getElementById("output2").innerHTML = umhautabelle[3]
  } else {
    document.getElementById("output2").innerHTML = umhautabelle[4]
  };
}
//synonymsucher24
const synonymListe = ["Umhauen","Wegsprengen","Niederstrecken","Umschmeißen","Umwerfen","Niederschlagen","Zu Boden werfen","Erschüttern","Überwältigen","Zertrümmern","Zerschmettern","Wegfegen","Wegblasen","Ausknocken","K.O. schlagen","Plattmachen","Fällen","Beseitigen","Auslöschen","Vernichten","Zerlegen","Zerstören","Niederringen","Überrennen","Wegkicken","Umstoßen"]
function suche() {
  let eingabe = document.getElementById("input1").value;
  if (synonymListe.includes(eingabe)) {
    document.getElementById("output3").style.color = "green";
    document.getElementById("output3").innerHTML = "Dieses Wort ist ein Synonym von 'Umhauen'."
  } else {
        document.getElementById("output3").style.color = "red";
    document.getElementById("output3").innerHTML = "Dieses Wort ist kein Synonym von 'Umhauen'."
  }
}