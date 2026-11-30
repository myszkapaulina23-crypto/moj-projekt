import React, { useState } from "react";
import "./App.css";

// baza produktow do wyswietlenia
const produkty = [
  { id: 1, nazwa: "Banan", kategoria: "Spożywcze", dostawa: "Darmowa dostawa", cena: 2.50, obrazek: "zdjecia/banan.png", opis: "slodki, dojrzaly banan" },
  { id: 2, nazwa: "Jabłko", kategoria: "Spożywcze", dostawa: "Darmowa dostawa", cena: 1.80, obrazek: "zdjecia/jablko.png", opis: "soczyste, pyszne jablko" },
  { id: 3, nazwa: "Książka", kategoria: "Książki", dostawa: "Dostawa 8.99 zł", cena: 15.00, obrazek: "zdjecia/ksiazka.png", opis: "ciekawa ksiazka przygodowa, 250 stron" },
  { id: 4, nazwa: "Długopis", kategoria: "Biuro", dostawa: "Darmowa dostawa", cena: 1.20, obrazek: "zdjecia/dlugopis.png", opis: "niebieski dlugopis do pisania" },
  { id: 5, nazwa: "Zeszyt", kategoria: "Biuro", dostawa: "Dostawa 8.99 zł", cena: 4.50, obrazek: "zdjecia/zeszyt.png", opis: "zeszyt a4, 60 stron" },
  { id: 6, nazwa: "Kubek", kategoria: "Dom", dostawa: "Darmowa dostawa", cena: 8.00, obrazek: "zdjecia/kubek.png", opis: "duzy ceramiczny kubek 300 ml" },
  { id: 7, nazwa: "Woda", kategoria: "Spożywcze", dostawa: "Darmowa dostawa", cena: 1.50, obrazek: "zdjecia/woda.png", opis: "woda niegazowana 0.5 l" },
  { id: 8, nazwa: "Chleb", kategoria: "Spożywcze", dostawa: "Darmowa dostawa", cena: 3.00, obrazek: "zdjecia/chleb.png", opis: "swiezy, chrupiacy chleb" },
  { id: 9, nazwa: "Piłka", kategoria: "Sport", dostawa: "Dostawa 9.99 zł", cena: 12.00, obrazek: "zdjecia/piłka.png", opis: "pilka do gry na boisku" },
  { id: 10, nazwa: "Koszulka", kategoria: "Odzież", dostawa: "Darmowa dostawa", cena: 20.00, obrazek: "zdjecia/koszulka.png", opis: "wygodna bawelniana koszulka" }
];

function App() {
  const [koszyk, ustawKoszyk] = useState([]);
  const [szukaj, ustawSzukaj] = useState("");
  const [kategoria, ustawKategorie] = useState("Wszystkie");
  const [sortowanie, ustawSortowanie] = useState("brak");
  const [otwartyOpis, ustawOtwartyOpis] = useState(0);

  function dodajDoKoszyka(produkt) {
    const nowyKoszyk = [...koszyk, produkt];
    ustawKoszyk(nowyKoszyk);
  }

  // przepisuje koszyk bez elementu o wybranym indeksie
  function usunZKoszyka(numerDoUsuniecia) {
    const nowyKoszyk = [];
    for (let i = 0; i < koszyk.length; i++) {
      if (i !== numerDoUsuniecia) {
        nowyKoszyk.push(koszyk[i]);
      }
    }
    ustawKoszyk(nowyKoszyk);
  }

  // pokazuje lub chowa opis po kliknieciu zdjecia
  function kliknijZdjecie(idProduktu) {
    if (otwartyOpis === idProduktu) {
      ustawOtwartyOpis(0);
    } else {
      ustawOtwartyOpis(idProduktu);
    }
  }

  // sumowanie cen w koszyku
  let suma = 0;
  for (let i = 0; i < koszyk.length; i++) {
    suma = suma + koszyk[i].cena;
  }

  // filtrowanie po wpisanej frazie i kategorii
  const znalezioneProdukty = [];
  for (let i = 0; i < produkty.length; i++) {
    const element = produkty[i];
    const pasujeNazwa = element.nazwa.toLowerCase().includes(szukaj.toLowerCase());

    let pasujeKategoria = false;
    if (kategoria === "Wszystkie") {
      pasujeKategoria = true;
    } else if (element.kategoria === kategoria) {
      pasujeKategoria = true;
    }

    if (pasujeNazwa && pasujeKategoria) {
      znalezioneProdukty.push(element);
    }
  }

  // proste sortowanie babelkowe rosnaco lub malejaco
  if (sortowanie === "rosnaco") {
    for (let i = 0; i < znalezioneProdukty.length; i++) {
      for (let j = 0; j < znalezioneProdukty.length - 1; j++) {
        if (znalezioneProdukty[j].cena > znalezioneProdukty[j + 1].cena) {
          const temp = znalezioneProdukty[j];
          znalezioneProdukty[j] = znalezioneProdukty[j + 1];
          znalezioneProdukty[j + 1] = temp;
        }
      }
    }
  }

  if (sortowanie === "malejaco") {
    for (let i = 0; i < znalezioneProdukty.length; i++) {
      for (let j = 0; j < znalezioneProdukty.length - 1; j++) {
        if (znalezioneProdukty[j].cena < znalezioneProdukty[j + 1].cena) {
          const temp = znalezioneProdukty[j];
          znalezioneProdukty[j] = znalezioneProdukty[j + 1];
          znalezioneProdukty[j + 1] = temp;
        }
      }
    }
  }

  function kupProdukty() {
    if (koszyk.length === 0) {
      alert("nie ma nic w koszyku");
    } else {
      alert("do zaplacenia " + suma.toFixed(2) + " zł");
      ustawKoszyk([]);
    }
  }

  return (
    <div className="strona">
      <div className="naglowek">
        <div className="naglowek-srodek">
          <h1 className="logo">moj-projekt</h1>
          <input
            type="text"
            className="wyszukiwarka"
            placeholder="Czego szukasz?"
            value={szukaj}
            onChange={(e) => ustawSzukaj(e.target.value)}
          />
          <div className="ikona-koszyka">
            W koszyku: <strong>{koszyk.length}</strong>
          </div>
        </div>
      </div>

      {/* pasek z kategoriami i sortowaniem */}
      <div className="pasek-kategorii">
        <div>
          <button className="przycisk-kat" onClick={() => ustawKategorie("Wszystkie")}>Wszystkie</button>
          <button className="przycisk-kat" onClick={() => ustawKategorie("Spożywcze")}>Spożywcze</button>
          <button className="przycisk-kat" onClick={() => ustawKategorie("Książki")}>Książki</button>
          <button className="przycisk-kat" onClick={() => ustawKategorie("Biuro")}>Biuro</button>
          <button className="przycisk-kat" onClick={() => ustawKategorie("Dom")}>Dom</button>
          <button className="przycisk-kat" onClick={() => ustawKategorie("Sport")}>Sport</button>
          <button className="przycisk-kat" onClick={() => ustawKategorie("Odzież")}>Odzież</button>
        </div>

        <select
          className="wybor-sortowania"
          value={sortowanie}
          onChange={(e) => ustawSortowanie(e.target.value)}
        >
          <option value="brak">Domyślnie</option>
          <option value="rosnaco">Rosnąco</option>
          <option value="malejaco">Malejąco</option>
        </select>
      </div>

      <div className="kontener">
        <div className="lista-produktow">
          {znalezioneProdukty.map((element) => (
            <div key={element.id} className="oferta">
              <img
                src={element.obrazek}
                alt={element.nazwa}
                className="zdjecie"
                onClick={() => kliknijZdjecie(element.id)}
              />
              <div className="opis-oferty">
                <p className="kategoria-tekst">{element.kategoria}</p>
                <h2 className="tytul">{element.nazwa}</h2>
                <p className="cena">{element.cena.toFixed(2)} zł</p>
                <p className="dostawa">{element.dostawa}</p>
                {otwartyOpis === element.id && (
                  <p className="krotki-opis">{element.opis}</p>
                )}
              </div>
              <div className="akcja-oferty">
                <button className="przycisk-dodaj" onClick={() => dodajDoKoszyka(element)}>
                  DODAJ DO KOSZYKA
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="koszyk">
          <h2>Twój koszyk</h2>
          {koszyk.length === 0 && <p className="pusty-tekst">Nie masz nic w koszyku.</p>}
          {koszyk.map((element, indeks) => (
            <div key={indeks} className="wiersz-koszyka">
              <span>{element.nazwa}</span>
              <div>
                <strong>{element.cena.toFixed(2)} zł </strong>
                <button className="przycisk-usun" onClick={() => usunZKoszyka(indeks)}>X</button>
              </div>
            </div>
          ))}
          {koszyk.length > 0 && (
            <div className="podsumowanie">
              <div className="suma-wiersz">
                <span>Do zapłaty:</span>
                <strong>{suma.toFixed(2)} zł</strong>
              </div>
              <button className="przycisk-kup" onClick={kupProdukty}>KUP I ZAPŁAĆ</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
