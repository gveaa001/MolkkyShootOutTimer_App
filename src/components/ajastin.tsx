import { useState, useRef, useEffect } from "react";

interface AjastinProps {
  alkuaika: number;
  nimi: string;
  onNimiMuuttui: (uusiNimi: string) => void;
  lukittu?: boolean;
  resetLaskuri: number;
}

export default function Ajastin({
  alkuaika,
  nimi,
  onNimiMuuttui,
  lukittu,
  resetLaskuri,
}: AjastinProps) {
  const [onMuokkausTilassa, setOnMuokkausTilassa] = useState(false);
  const [jaljellaOlevaAika, setJaljellaOlevaAika] = useState(alkuaika);
  const [onKaynnissa, setOnKaynnissa] = useState(false);

  const [countdown, setCountdown] = useState<number | null>(null);
  const countdownIntervalId = useRef<number | null>(null);

  const intervalliId = useRef<number | null>(null);

  const alkulaskuAani = useRef<HTMLAudioElement | null>(null);
  const piippausAani = useRef<HTMLAudioElement | null>(null);
  const loppuAani = useRef<HTMLAudioElement | null>(null);
  const startAani = useRef<HTMLAudioElement | null>(null);

  const viimePiippausSekunti = useRef<number | null>(null);

  // Tallennetaan aika ennen Aloita-napin painamista
  const ennenAloitustaAika = useRef<number>(alkuaika);

  useEffect(() => {
    alkulaskuAani.current = new Audio("/sounds/alkulasku.mp3");
    piippausAani.current = new Audio("/sounds/piippaus.mp3");
    loppuAani.current = new Audio("/sounds/aikaloppu.mp3");
    startAani.current = new Audio("/sounds/laskentastart.mp3");
  }, []);

  useEffect(() => {
    setJaljellaOlevaAika(alkuaika);
    ennenAloitustaAika.current = alkuaika;
  }, [alkuaika]);

  useEffect(() => {
    if (intervalliId.current) clearInterval(intervalliId.current);
    if (countdownIntervalId.current) clearInterval(countdownIntervalId.current);

    setJaljellaOlevaAika(Number(alkuaika));
    ennenAloitustaAika.current = Number(alkuaika);

    setOnKaynnissa(false);
    viimePiippausSekunti.current = null;
    setCountdown(null);
  }, [resetLaskuri, alkuaika]);

  const aloitaCountdown = () => {
  if (lukittu) return;

  ennenAloitustaAika.current = jaljellaOlevaAika;

  // 🔥 Näytetään 3 ja soitetaan alkulasku heti
  setCountdown(3);
  alkulaskuAani.current?.play();

  let vaihe = 3;

  countdownIntervalId.current = window.setInterval(() => {

    if (vaihe > 1) {
      vaihe -= 1;
      setCountdown(vaihe);

      // 🔥 Soi 2 ja 1 kohdalla
      alkulaskuAani.current?.play();
    }

    else if (vaihe === 1) {

      // 🔥 Soitetaan start-ääni (EI enää alkulaskua tässä)
      startAani.current?.play();

      // 🔥 Aika alkaa heti
      kaynnistaAjastin();

      // Poistetaan countdown nopeasti
      setTimeout(() => {
        setCountdown(null);
      }, 50);

      vaihe = 0;

      clearInterval(countdownIntervalId.current!);
      countdownIntervalId.current = null;
    }

  }, 1000);
};


  const kaynnistaAjastin = () => {
    setOnKaynnissa(true);

    intervalliId.current = window.setInterval(() => {
      setJaljellaOlevaAika((edellinenAika) => {
        const kokonaisetSekunnit = Math.ceil(edellinenAika);

        // 🔥 Loppulaskenta (10 sekunnista alaspäin)
        if (kokonaisetSekunnit <= 10 && kokonaisetSekunnit > 0) {
          if (viimePiippausSekunti.current !== kokonaisetSekunnit) {
            viimePiippausSekunti.current = kokonaisetSekunnit;
            piippausAani.current?.play();
          }
        }

        if (edellinenAika <= 0.1) {
          clearInterval(intervalliId.current!);
          setOnKaynnissa(false);
          loppuAani.current?.play();
          return 0;
        }

        return Number((edellinenAika - 0.1).toFixed(1));
      });
    }, 100);
  };

  const pysaytaAjastin = () => {
    if (intervalliId.current) {
      clearInterval(intervalliId.current);
      intervalliId.current = null;
    }

    // Countdownin aikana → palautetaan aika ennen aloitusta
    if (countdown !== null) {
      if (countdownIntervalId.current) {
        clearInterval(countdownIntervalId.current);
        countdownIntervalId.current = null;
      }

      setCountdown(null);
      setOnKaynnissa(false);
      setJaljellaOlevaAika(ennenAloitustaAika.current);
      viimePiippausSekunti.current = null;
      return;
    }

    // Ajastimen käydessä → pysäytetään mutta ei palauteta aikaa
    setOnKaynnissa(false);
  };

  const vaihdaAjastimenTila = () => {
    if (onKaynnissa || countdown !== null) {
      pysaytaAjastin();
    } else {
      aloitaCountdown();
    }
  };

  useEffect(() => {
    return () => {
      if (intervalliId.current) clearInterval(intervalliId.current);
      if (countdownIntervalId.current) clearInterval(countdownIntervalId.current);
    };
  }, []);

  return (
    <>
      {onMuokkausTilassa ? (
        <div className="nimimuokkaus">
          <input
            className="nimiinput"
            value={nimi}
            onChange={(e) => onNimiMuuttui(e.target.value)}
          />
          <button onClick={() => setOnMuokkausTilassa(false)}>Tallenna</button>
        </div>
      ) : (
        <div className="niminakyy">
          <span>{nimi}</span>
          <button onClick={() => setOnMuokkausTilassa(true)}>Muokkaa</button>
        </div>
      )}

      <div className="ajastinnakyy">
        {countdown !== null ? countdown : `${jaljellaOlevaAika.toFixed(2)} s`}
      </div>

      <button
        className={`ajastinnappi ${
          onKaynnissa ? "ajastin-kaynnissa" : "ajastin-pysahdyksissa"
        }`}
        onClick={vaihdaAjastimenTila}
        disabled={lukittu}
      >
        {onKaynnissa || countdown !== null ? "Lopeta" : "Aloita"}
      </button>
    </>
  );
}
