import { useState } from "react";

interface PisteenlaskuProps {
  maxpisteet: number;
  tiputus: number;
  heitot: number;
  nimi1: string;
  nimi2: string;
  onHeitotLoppu1: () => void;
  onHeitotLoppu2: () => void;
  onHeitotAuki1: () => void;
  onHeitotAuki2: () => void;
  onResetKaikki: () => void;
}

interface Heitto {
  id: number;
  pisteet: number;
}

export default function Pisteenlasku({
  maxpisteet,
  tiputus,
  heitot,
  nimi1,
  nimi2,
  onHeitotLoppu1,
  onHeitotLoppu2,
  onHeitotAuki1,
  onHeitotAuki2,
  onResetKaikki

}: PisteenlaskuProps) {
  const [syote, setSyote] = useState("");
  const [viesti, setViesti] = useState("");

  const [heitot1, setHeitot1] = useState<Heitto[]>([]);
  const [heitot2, setHeitot2] = useState<Heitto[]>([]);

  const [kaytetytHeitot1, setKaytetytHeitot1] = useState(0);
  const [kaytetytHeitot2, setKaytetytHeitot2] = useState(0);

  const laskePisteet = (lista: Heitto[]): number => {
    let summa = 0;
    let naytto = 0;
    let tiputettu = false;

    for (const h of lista) {
      summa += h.pisteet;

      if (!tiputettu) {
        if (summa <= maxpisteet) {
          naytto = summa;
        } else {
          tiputettu = true;
          naytto = tiputus;
        }
      } else {
        naytto += h.pisteet;
        if (naytto > maxpisteet) {
          naytto = tiputus;
        }
      }
    }

    return naytto;
  };

  const pisteet1 = laskePisteet(heitot1);
  const pisteet2 = laskePisteet(heitot2);

  const lisaaHeitto = (pelaaja: 1 | 2) => {
    const tulos = Number(syote);

    if (!syote || isNaN(tulos)) {
      setViesti("Anna heiton pisteet.");
      return;
    }

    if (tulos < 0 || tulos > 12) {
      setViesti("Heiton tulee olla 0-12.");
      return;
    }

    setViesti("");

    if (pelaaja === 1) {
      const uusi = kaytetytHeitot1 + 1;

      setHeitot1([...heitot1, { id: Date.now(), pisteet: tulos }]);
      setKaytetytHeitot1(uusi);

      if (uusi >= heitot) {
        setViesti(`${nimi1}: Kaikki heitot käytetty.`);
        onHeitotLoppu1();
      }
    } else {
      const uusi = kaytetytHeitot2 + 1;

      setHeitot2([...heitot2, { id: Date.now(), pisteet: tulos }]);
      setKaytetytHeitot2(uusi);

      if (uusi >= heitot) {
        setViesti(`${nimi2}: Kaikki heitot käytetty.`);
        onHeitotLoppu2();
      }
    }

    setSyote("");
  };

  const poistaHeitto = (pelaaja: 1 | 2, id: number) => {
    if (pelaaja === 1) {
      setHeitot1(heitot1.filter((h) => h.id !== id));
      setKaytetytHeitot1((prev) => Math.max(prev - 1, 0));
      onHeitotAuki1();
    } else {
      setHeitot2(heitot2.filter((h) => h.id !== id));
      setKaytetytHeitot2((prev) => Math.max(prev - 1, 0));
      onHeitotAuki2();
    }

    setViesti("");
  };

  const nollaa = () => {
    setHeitot1([]);
    setHeitot2([]);
    setKaytetytHeitot1(0);
    setKaytetytHeitot2(0);
    setViesti("");
    onResetKaikki();
  };

  return (
    <div className="pisteytys">

      <div className="pisteytys-merkkausrivi">
        <input
          type="number"
          className="score-input"
          placeholder="Merkitse pistemäärä..."
          value={syote}
          onChange={(e) => setSyote(e.target.value)}
        />

        <div className="pisteytys-nappirivi">
          <button className="nappi-pelaaja1" onClick={() => lisaaHeitto(1)}>
            Lisää pisteet {nimi1}
          </button>

          <button className="nappi-pelaaja2" onClick={() => lisaaHeitto(2)}>
            Lisää pisteet {nimi2}
          </button>
        </div>
      </div>

      {viesti && <p>{viesti}</p>}

      <div className="taulukkorivi">

        <div className="taulukko pelaaja1">
          <h2>{nimi1}</h2>
          <h3>Heitot = {kaytetytHeitot1}/{heitot}</h3>
          <h4>Pisteet = {pisteet1}</h4>

          <table>
            <tbody>
              {heitot1.map((h) => (
                <tr key={h.id}>
                  <td>{h.pisteet}</td>
                  <td>
                    <button onClick={() => poistaHeitto(1, h.id)}>Poista</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="taulukko pelaaja2">
          <h2>{nimi2}</h2>
          <h3>Heitot = {kaytetytHeitot2}/{heitot}</h3>
          <h4>Pisteet = {pisteet2}</h4>

          <table>
            <tbody>
              {heitot2.map((h) => (
                <tr key={h.id}>
                  <td>{h.pisteet}</td>
                  <td>
                    <button onClick={() => poistaHeitto(2, h.id)}>Poista</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      <button className="nappimusta" onClick={nollaa}>
        Nollaa taulukot ja ajastin
      </button>
    </div>
  );
}
