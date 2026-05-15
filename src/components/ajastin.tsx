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

  const intervalliId = useRef<number | null>(null);

  const piippausAani = useRef<HTMLAudioElement | null>(null);
  const loppuAani = useRef<HTMLAudioElement | null>(null);

  const viimePiippausSekunti = useRef<number | null>(null);

  useEffect(() => {
    piippausAani.current = new Audio("/sounds/piippaus.mp3");
    loppuAani.current = new Audio("/sounds/aikaloppu.mp3");
  }, []);

  useEffect(() => {
    setJaljellaOlevaAika(alkuaika);
  }, [alkuaika]);

  useEffect(() => {
    if (intervalliId.current) {
      clearInterval(intervalliId.current);
    }
    setJaljellaOlevaAika(Number(alkuaika));
    setOnKaynnissa(false);
    viimePiippausSekunti.current = null;
  }, [resetLaskuri, alkuaika]);

  const kaynnistaAjastin = () => {
    if (lukittu || onKaynnissa) return;
    setOnKaynnissa(true);

    piippausAani.current?.load();
    loppuAani.current?.load();

    intervalliId.current = window.setInterval(() => {
      setJaljellaOlevaAika((edellinenAika) => {
        const kokonaisetSekunnit = Math.ceil(edellinenAika);

        if (kokonaisetSekunnit <= 5 && kokonaisetSekunnit > 0) {
          if (viimePiippausSekunti.current !== kokonaisetSekunnit) {
            viimePiippausSekunti.current = kokonaisetSekunnit;

            if (piippausAani.current) {
              piippausAani.current.currentTime = 0;
              piippausAani.current.play();
            }
          }
        }


        if (edellinenAika <= 0.1) {
          if (intervalliId.current) {
            clearInterval(intervalliId.current);
          }
          setOnKaynnissa(false);

          if (loppuAani.current) {
            loppuAani.current.currentTime = 0;
            loppuAani.current.play();
          }

          return 0;
        }

        return Number((edellinenAika - 0.1).toFixed(1));
      });
    }, 100);
  };

  const pysaytaAjastin = () => {
    if (intervalliId.current) {
      clearInterval(intervalliId.current);
    }
    setOnKaynnissa(false);
  };

  const vaihdaAjastimenTila = () => {
    if (onKaynnissa) {
      pysaytaAjastin();
    } else {
      kaynnistaAjastin();
    }
  };

  useEffect(() => {
    return () => {
      if (intervalliId.current) {
        clearInterval(intervalliId.current);
      }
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

      <div className="ajastinnakyy">{jaljellaOlevaAika.toFixed(2)} s</div>

      <button
        className={`ajastinnappi ${
          onKaynnissa ? "ajastin-kaynnissa" : "ajastin-pysahdyksissa"
        }`}
        onClick={vaihdaAjastimenTila}
        disabled={lukittu}
      >
        {onKaynnissa ? "Lopeta" : "Aloita"}
      </button>
    </>
  );
}
