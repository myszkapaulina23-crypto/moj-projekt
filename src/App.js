import React, { useState } from 'react';
import './App.css';

// baza produktow do wyswietlenia
const produkty = [
  { id: 1, nazwa: "Banan", dostawa: "Darmowa dostawa", cena: 2.50, obrazek: "zdjecia/banan.png" },
  { id: 2, nazwa: "Jabłko", dostawa: "Darmowa dostawa", cena: 1.80, obrazek: "zdjecia/jablko.png" },
  { id: 3, nazwa: "Książka", dostawa: "Dostawa 8.99 zł", cena: 15.00, obrazek: "zdjecia/ksiazka.png" },
  { id: 4, nazwa: "Długopis", dostawa: "Darmowa dostawa", cena: 1.20, obrazek: "zdjecia/dlugopis.png" },
  { id: 5, nazwa: "Zeszyt", dostawa: "Dostawa 8.99 zł", cena: 4.50, obrazek: "zdjecia/zeszyt.png" },
  { id: 6, nazwa: "Kubek", dostawa: "Darmowa dostawa", cena: 8.00, obrazek: "zdjecia/kubek.png" },
  { id: 7, nazwa: "Woda", dostawa: "Darmowa dostawa", cena: 1.50, obrazek: "zdjecia/woda.png" },
  { id: 8, nazwa: "Chleb", dostawa: "Darmowa dostawa", cena: 3.00, obrazek: "zdjecia/chleb.png" },
  { id: 9, nazwa: "Piłka", dostawa: "Dostawa 9.99 zł", cena: 12.00, obrazek: "zdjecia/piłka.png" },
  { id: 10, nazwa: "Koszulka", dostawa: "Darmowa dostawa", cena: 20.00, obrazek: "zdjecia/koszulka.png" }
];

function App() {
  const [koszyk, ustawKoszyk] = useState([]);
  const [szukaj, ustawSzukaj] = useState("");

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

  // sumowanie cen w koszyku
  let suma = 0;
  for (let i = 0; i < koszyk.length; i++) {
    suma = suma + koszyk[i].cena;
  }

  // filtrowanie po wpisanej frazie
  const znalezioneProdukty = [];
  for (let i = 0; i < produkty.length; i++) {
    const element = produkty[i];
    if (element.nazwa.toLowerCase().includes(szukaj.toLowerCase())) {
      znalezioneProdukty.push(element);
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

      <div className="kontener">
        <div className="lista-produktow">
          {znalezioneProdukty.map((element) => (
            <div key={element.id} className="oferta">
              <img src={element.obrazek} alt={element.nazwa} className="zdjecie" />
              <div className="opis-oferty">
                <h2 className="tytul">{element.nazwa}</h2>
                <p className="cena">{element.cena.toFixed(2)} zł</p>
                <p className="dostawa">{element.dostawa}</p>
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
